/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  signInWithPopup, 
  GoogleAuthProvider,
  User as FirebaseUser,
  updateProfile
} from 'firebase/auth';
import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot 
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../utils/firebase';
import { StoryboardShot } from '../types';
import audio from '../utils/audio';

export interface UserProfile {
  uid: string;
  email: string;
  username: string;
  role: 'operator' | 'auteur' | 'admin';
  createdAt: string;
  updatedAt?: string;
}

export type NotificationCategory = 'feature_update' | 'update' | 'recommendation';

export interface NotificationDispatch {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: NotificationCategory;
  timestamp: string;
  isRead: boolean;
}

export interface SavedStoryboard {
  id: string;
  userId: string;
  format: string;
  location: string;
  emotionalCore: string;
  chaosType: string;
  shots: StoryboardShot[];
  updatedAt: string;
}

interface AuthContextType {
  user: UserProfile | null;
  fbUser: FirebaseUser | null;
  loading: boolean;
  isFirebaseActive: boolean;
  notifications: NotificationDispatch[];
  savedStoryboards: SavedStoryboard[];
  signUp: (email: string, pass: string, name: string) => Promise<void>;
  logIn: (email: string, pass: string) => Promise<void>;
  logInWithGoogle: () => Promise<void>;
  logOut: () => Promise<void>;
  addNotification: (title: string, description: string, category: NotificationCategory) => void;
  markNotificationAsRead: (notifyId: string) => Promise<void>;
  clearNotification: (notifyId: string) => Promise<void>;
  saveStoryboardToCloud: (id: string, format: string, loc: string, core: string, chaos: string, shots: StoryboardShot[]) => Promise<void>;
  deleteStoryboardFromCloud: (id: string) => Promise<void>;
  simulateToastNotification: (title: string, desc: string, cat: NotificationCategory) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [fbUser, setFbUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isFirebaseActive, setIsFirebaseActive] = useState<boolean>(false);
  const [notifications, setNotifications] = useState<NotificationDispatch[]>([]);
  const [savedStoryboards, setSavedStoryboards] = useState<SavedStoryboard[]>([]);

  // Toast preview tracker for micro notifications in UI
  const [lastToast, setLastToast] = useState<{ title: string; desc: string; visible: boolean } | null>(null);

  // Checks if the configuration is real (not the placeholder)
  useEffect(() => {
    const isMock = auth.config?.apiKey?.includes('dummy-api-key') || !auth.config?.apiKey;
    setIsFirebaseActive(!isMock);
  }, []);

  // Sync auth state
  useEffect(() => {
    let unsubscribeProfile: (() => void) | null = null;
    let unsubscribeBoards: (() => void) | null = null;
    let unsubscribeNotifies: (() => void) | null = null;

    if (isFirebaseActive) {
      const unsubAuth = onAuthStateChanged(auth, async (currentFbUser) => {
        setFbUser(currentFbUser);
        if (currentFbUser) {
          // Setup real-time listeners for user profile, storyboards, and notifications
          const profileDocRef = doc(db, 'users', currentFbUser.uid);
          
          unsubscribeProfile = onSnapshot(profileDocRef, (docSnap) => {
            if (docSnap.exists()) {
              setUser(docSnap.data() as UserProfile);
            } else {
              // Create dynamic profile if none exists
              const newProfile: UserProfile = {
                uid: currentFbUser.uid,
                email: currentFbUser.email || '',
                username: currentFbUser.displayName || currentFbUser.email?.split('@')[0] || 'Operator',
                role: 'operator',
                createdAt: new Date().toISOString()
              };
              setDoc(profileDocRef, newProfile).catch(err => {
                console.error('[PROFILE-AUTO-CREATE-FAILED]:', err);
              });
              setUser(newProfile);
            }
          }, (err) => {
            console.error('Real-time Profile error:', err);
          });

          // Subscribe to storyboards subcollection
          const boardsCollRef = collection(db, 'users', currentFbUser.uid, 'storyboards');
          unsubscribeBoards = onSnapshot(boardsCollRef, (snap) => {
            const list: SavedStoryboard[] = [];
            snap.forEach((doc) => {
              list.push(doc.data() as SavedStoryboard);
            });
            setSavedStoryboards(list);
          }, (err) => {
            console.error('Real-time Storyboards error:', err);
          });

          // Subscribe to notifications subcollection
          const notifyCollRef = collection(db, 'users', currentFbUser.uid, 'notifications');
          unsubscribeNotifies = onSnapshot(notifyCollRef, (snap) => {
            const list: NotificationDispatch[] = [];
            snap.forEach((doc) => {
              list.push(doc.data() as NotificationDispatch);
            });
            // Sort notifications descending by timestamp
            list.sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
            setNotifications(list);
          }, (err) => {
            console.error('Real-time Notifications error:', err);
          });

        } else {
          setUser(null);
          setSavedStoryboards([]);
          setNotifications([]);
        }
        setLoading(false);
      });

      return () => {
        unsubAuth();
        if (unsubscribeProfile) unsubscribeProfile();
        if (unsubscribeBoards) unsubscribeBoards();
        if (unsubscribeNotifies) unsubscribeNotifies();
      };
    } else {
      // Local fallback mode system if credentials are unconfigured
      const localProfile = localStorage.getItem('auteur_user_profile');
      const localBoards = localStorage.getItem('auteur_saved_storyboards');
      const localNotifies = localStorage.getItem('auteur_notifications');

      if (localProfile) {
        setUser(JSON.parse(localProfile));
      }
      if (localBoards) {
        setSavedStoryboards(JSON.parse(localBoards));
      } else {
        setSavedStoryboards([]);
      }
      if (localNotifies) {
        setNotifications(JSON.parse(localNotifies));
      } else {
        // Initial setup recommendations for new users
        const defaultNotifies: NotificationDispatch[] = [
          {
            id: 'init-1',
            userId: 'local-operator',
            title: 'Katalogisierung eingeleitet',
            description: 'Herzlich willkommen im Auteur-Arbeitsplatz. Ihr Operator-Profil wurde lokal registriert.',
            category: 'feature_update',
            timestamp: new Date().toISOString(),
            isRead: false
          },
          {
            id: 'init-2',
            userId: 'local-operator',
            title: 'Richtlinie: Planparallelität',
            description: 'System-Empfehlung: Verwenden Sie feste Stative. Der Auteur filtert schiefe Winkel und unstete Kamerafahrten.',
            category: 'recommendation',
            timestamp: new Date(Date.now() - 60000).toISOString(),
            isRead: false
          }
        ];
        setNotifications(defaultNotifies);
        localStorage.setItem('auteur_notifications', JSON.stringify(defaultNotifies));
      }
      setLoading(false);
    }
  }, [isFirebaseActive]);

  // Auth Operations
  const signUp = async (email: string, pass: string, name: string) => {
    audio.playClick();
    if (isFirebaseActive) {
      try {
        const credential = await createUserWithEmailAndPassword(auth, email, pass);
        await updateProfile(credential.user, { displayName: name });
        // Create matching database profile
        const newProfile: UserProfile = {
          uid: credential.user.uid,
          email,
          username: name,
          role: 'operator',
          createdAt: new Date().toISOString()
        };
        await setDoc(doc(db, 'users', credential.user.uid), newProfile);
        setUser(newProfile);
        
        // Trigger automated signup dispatch
        setTimeout(() => {
          addNotification(
            'Lizenzierung erteilt',
            `Operator ${name} wurde erfolgreich im Zentralarchiv registriert.`,
            'feature_update'
          );
        }, 1000);
      } catch (err) {
        console.error('Real Signup error:', err);
        throw err;
      }
    } else {
      // Local setup creator
      const localUid = 'local-' + Math.random().toString(36).substring(2, 9);
      const newProfile: UserProfile = {
        uid: localUid,
        email,
        username: name,
        role: 'auteur',
        createdAt: new Date().toISOString()
      };
      setUser(newProfile);
      localStorage.setItem('auteur_user_profile', JSON.stringify(newProfile));
      
      // Inject alert
      addNotification(
        'Operator verifiziert (Lokal)',
        `Sicherheitsstufe: Lokale Sandbox. Registrierungsnummer: REG_${Math.floor(Math.random() * 90000) + 10000}`,
        'feature_update'
      );
    }
  };

  const logIn = async (email: string, pass: string) => {
    audio.playClick();
    if (isFirebaseActive) {
      try {
        await signInWithEmailAndPassword(auth, email, pass);
        addNotification(
          'Chronisten-Anmeldung erfasst',
          'Sitzungs-Identifikation abgeschlossen. Datenbankverbindung stabilisiert.',
          'update'
        );
      } catch (err) {
        console.error('Real Login error:', err);
        throw err;
      }
    } else {
      // Local login checker (match stored credentials or create local profile)
      const cached = localStorage.getItem('auteur_user_profile');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed.email === email) {
          setUser(parsed);
          addNotification('Zugriff gewährt', `Willkommen zurück, Chronist ${parsed.username}.`, 'update');
          return;
        }
      }
      // Create simple local user session matching it
      const newProfile: UserProfile = {
        uid: 'local-user',
        email,
        username: email.split('@')[0],
        role: 'operator',
        createdAt: new Date().toISOString()
      };
      setUser(newProfile);
      localStorage.setItem('auteur_user_profile', JSON.stringify(newProfile));
      addNotification('Zugriff gewährt (Lokal)', `Willkommen zurück, Chronist ${newProfile.username}.`, 'update');
    }
  };

  const logInWithGoogle = async () => {
    audio.playClick();
    if (isFirebaseActive) {
      try {
        const provider = new GoogleAuthProvider();
        const credential = await signInWithPopup(auth, provider);
        const fbUid = credential.user.uid;
        
        const profileDocRef = doc(db, 'users', fbUid);
        const docSnap = await getDoc(profileDocRef);
        
        let customProfile: UserProfile;
        if (!docSnap.exists()) {
          customProfile = {
            uid: fbUid,
            email: credential.user.email || '',
            username: credential.user.displayName || credential.user.email?.split('@')[0] || 'Operator',
            role: 'operator',
            createdAt: new Date().toISOString()
          };
          await setDoc(profileDocRef, customProfile);
        } else {
          customProfile = docSnap.data() as UserProfile;
        }
        setUser(customProfile);
        addNotification('Google-Authentifizierung erfolgt', 'Symmetrischer Authentifizierungstyp validiert.', 'update');
      } catch (err) {
        console.error('Google Sign In active failure:', err);
        throw err;
      }
    } else {
      // Offline Simulation
      const newProfile: UserProfile = {
        uid: 'local-google',
        email: 'ben.poersch@gmail.com',
        username: 'Ben Poersch',
        role: 'auteur',
        createdAt: new Date().toISOString()
      };
      setUser(newProfile);
      localStorage.setItem('auteur_user_profile', JSON.stringify(newProfile));
      
      addNotification('Google-Authentifizierung erfolgt (Sandbox)', 'Mock-Zugriff für Operator Ben Poersch freigeschaltet.', 'update');
    }
  };

  const logOut = async () => {
    audio.playClick();
    if (isFirebaseActive) {
      await signOut(auth);
    } else {
      setUser(null);
      localStorage.removeItem('auteur_user_profile');
    }
    // Fire dynamic notification in state or toast
    simulateToastNotification('Sitzung beendet', 'Operator vom Symmetrie-Terminal abgemeldet.', 'update');
  };

  // Notifications API
  const addNotification = (title: string, description: string, category: NotificationCategory) => {
    const notifyId = 'dispatch-' + Math.random().toString(36).substring(2, 9);
    const userId = user ? user.uid : 'anonymous';
    const newNotify: NotificationDispatch = {
      id: notifyId,
      userId,
      title,
      description,
      category,
      timestamp: new Date().toISOString(),
      isRead: false
    };

    if (isFirebaseActive && fbUser) {
      const docRef = doc(db, 'users', fbUser.uid, 'notifications', notifyId);
      setDoc(docRef, newNotify).catch(err => {
        handleFirestoreError(err, OperationType.CREATE, `users/${fbUser.uid}/notifications/${notifyId}`);
      });
    } else {
      // Sync local storage list
      const updated = [newNotify, ...notifications];
      setNotifications(updated);
      localStorage.setItem('auteur_notifications', JSON.stringify(updated));
    }

    // Audio cue and pop a temporary visual toast alert
    audio.playTick();
    simulateToastNotification(title, description, category);
  };

  const markNotificationAsRead = async (notifyId: string) => {
    audio.playMechanicalToggle();
    if (isFirebaseActive && fbUser) {
      try {
        const docRef = doc(db, 'users', fbUser.uid, 'notifications', notifyId);
        await updateDoc(docRef, { isRead: true });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${fbUser.uid}/notifications/${notifyId}`);
      }
    } else {
      const updated = notifications.map(n => n.id === notifyId ? { ...n, isRead: true } : n);
      setNotifications(updated);
      localStorage.setItem('auteur_notifications', JSON.stringify(updated));
    }
  };

  const clearNotification = async (notifyId: string) => {
    audio.playClick();
    if (isFirebaseActive && fbUser) {
      try {
        const docRef = doc(db, 'users', fbUser.uid, 'notifications', notifyId);
        await deleteDoc(docRef);
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `users/${fbUser.uid}/notifications/${notifyId}`);
      }
    } else {
      const updated = notifications.filter(n => n.id !== notifyId);
      setNotifications(updated);
      localStorage.setItem('auteur_notifications', JSON.stringify(updated));
    }
  };

  // Store user-defined storyboard plans securely in subcollections
  const saveStoryboardToCloud = async (
    id: string, 
    format: string, 
    loc: string, 
    core: string, 
    chaos: string, 
    shots: StoryboardShot[]
  ) => {
    audio.playClick();
    const userId = user ? user.uid : 'local-operator';
    const payload: SavedStoryboard = {
      id,
      userId,
      format,
      location: loc,
      emotionalCore: core,
      chaosType: chaos,
      shots,
      updatedAt: new Date().toISOString()
    };

    if (isFirebaseActive && fbUser) {
      try {
        const docRef = doc(db, 'users', fbUser.uid, 'storyboards', id);
        await setDoc(docRef, payload);
        addNotification(
          'Storyboard archiviert',
          `Der Aufnahme-Steuerungsplan [${id.toUpperCase()}] wurde in der Cloud-Soll-Symmetrie hinterlegt.`,
          'update'
        );
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${fbUser.uid}/storyboards/${id}`);
      }
    } else {
      const existingBoardsList = [...savedStoryboards];
      const matchIdx = existingBoardsList.findIndex(b => b.id === id);
      if (matchIdx !== -1) {
        existingBoardsList[matchIdx] = payload;
      } else {
        existingBoardsList.push(payload);
      }
      setSavedStoryboards(existingBoardsList);
      localStorage.setItem('auteur_saved_storyboards', JSON.stringify(existingBoardsList));
      
      addNotification(
        'Storyboard gesichert (Lokal)',
        `Ihr geordneter Drehplan [${id.toUpperCase()}] wurde in das lokale Speicherregister verschoben.`,
        'update'
      );
    }
  };

  const deleteStoryboardFromCloud = async (id: string) => {
    audio.playClick();
    if (isFirebaseActive && fbUser) {
      try {
        const docRef = doc(db, 'users', fbUser.uid, 'storyboards', id);
        await deleteDoc(docRef);
        addNotification('Katalog entfernt', `Aufnahmeplan [${id.toUpperCase()}] unumkehrbar aus Systemordnung gelöscht.`, 'update');
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `users/${fbUser.uid}/storyboards/${id}`);
      }
    } else {
      const updated = savedStoryboards.filter(b => b.id !== id);
      setSavedStoryboards(updated);
      localStorage.setItem('auteur_saved_storyboards', JSON.stringify(updated));
      addNotification('Katalog entfernt (Lokal)', `Plan [${id.toUpperCase()}] aus lokalem Register gelöscht.`, 'update');
    }
  };

  const simulateToastNotification = (title: string, desc: string, cat: NotificationCategory) => {
    // Write simple event dispatcher so view layouts can hook of toast overlays
    const event = new CustomEvent('auteur-notification-alert', { detail: { title, desc, category: cat } });
    window.dispatchEvent(event);
  };

  return (
    <AuthContext.Provider value={{
      user,
      fbUser,
      loading,
      isFirebaseActive,
      notifications,
      savedStoryboards,
      signUp,
      logIn,
      logInWithGoogle,
      logOut,
      addNotification,
      markNotificationAsRead,
      clearNotification,
      saveStoryboardToCloud,
      deleteStoryboardFromCloud,
      simulateToastNotification
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
