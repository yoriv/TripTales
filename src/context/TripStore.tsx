import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { SEED_DESTINATIONS, SEED_POSTS, SEED_SAVED_IDS } from "../data/trips";
import {
  handleFrom,
  initialsFrom,
  paletteFor,
  slugify,
  toTitleCase,
} from "../lib/lookups";
import type { Destination, NewPostInput, Post } from "../types";
import { useToast } from "./ToastProvider";

interface PersistedState {
  localPosts: Post[];
  localDestinations: Destination[];
  likes: string[];
  saves: string[];
  profileName: string;
}

interface TripValue {
  posts: Post[];
  destinations: Destination[];
  likedIds: Set<string>;
  savedIds: Set<string>;
  profileName: string;
  publish: (input: NewPostInput) => Post;
  toggleLike: (postId: string) => boolean;
  toggleSave: (postId: string) => boolean;
  likeCountFor: (post: Post) => number;
  getDestination: (id: string) => Destination | undefined;
}

const STORAGE_KEY = "triptales:v1";
const TripContext = createContext<TripValue | null>(null);

function loadInitial(): PersistedState {
  const fallback: PersistedState = {
    localPosts: [],
    localDestinations: [],
    likes: [],
    saves: SEED_SAVED_IDS,
    profileName: "",
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      localPosts: Array.isArray(parsed.localPosts) ? parsed.localPosts : [],
      localDestinations: Array.isArray(parsed.localDestinations) ? parsed.localDestinations : [],
      likes: Array.isArray(parsed.likes) ? parsed.likes.filter((id) => typeof id === "string") : [],
      saves: Array.isArray(parsed.saves) ? parsed.saves.filter((id) => typeof id === "string") : fallback.saves,
      profileName: typeof parsed.profileName === "string" ? parsed.profileName : "",
    };
  } catch {
    return fallback;
  }
}

export function TripStoreProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(loadInitial);
  const [localPosts, setLocalPosts] = useState<Post[]>(initial.localPosts);
  const [localDestinations, setLocalDestinations] = useState<Destination[]>(initial.localDestinations);
  const [likes, setLikes] = useState<string[]>(initial.likes);
  const [saves, setSaves] = useState<string[]>(initial.saves);
  const [profileName, setProfileName] = useState(initial.profileName);
  const { pushToast } = useToast();
  const warnedAboutStorage = useRef(false);

  const posts = useMemo(() => [...localPosts, ...SEED_POSTS], [localPosts]);

  const destinations = useMemo(() => {
    const known = new Set(SEED_DESTINATIONS.map((destination) => destination.id));
    return [...SEED_DESTINATIONS, ...localDestinations.filter((destination) => !known.has(destination.id))];
  }, [localDestinations]);

  const likedIds = useMemo(() => new Set(likes), [likes]);
  const savedIds = useMemo(() => new Set(saves), [saves]);

  useEffect(() => {
    const payload: PersistedState = { localPosts, localDestinations, likes, saves, profileName };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      if (!warnedAboutStorage.current) {
        warnedAboutStorage.current = true;
        pushToast("Storage is full — new tales will only last this session.");
      }
    }
  }, [localPosts, localDestinations, likes, saves, profileName, pushToast]);

  const toggleLike = useCallback(
    (postId: string) => {
      const willLike = !likes.includes(postId);
      setLikes((current) =>
        willLike ? [...current, postId] : current.filter((id) => id !== postId)
      );
      return willLike;
    },
    [likes]
  );

  const toggleSave = useCallback(
    (postId: string) => {
      const willSave = !saves.includes(postId);
      setSaves((current) =>
        willSave ? [...current, postId] : current.filter((id) => id !== postId)
      );
      return willSave;
    },
    [saves]
  );

  const publish = useCallback(
    (input: NewPostInput): Post => {
      const cleanName = input.destinationName.trim().replace(/\s+/g, " ");
      let destination = destinations.find(
        (entry) => entry.name.toLowerCase() === cleanName.toLowerCase()
      );

      if (!destination) {
        const base = slugify(cleanName) || `place-${Date.now()}`;
        let id = base;
        let suffix = 2;
        while (destinations.some((entry) => entry.id === id)) {
          id = `${base}-${suffix}`;
          suffix += 1;
        }
        destination = {
          id,
          name: toTitleCase(cleanName),
          country: "",
          tagline: "A fresh page, written by travelers.",
          cover: input.photos[0]?.src ?? "",
        };
        setLocalDestinations((current) => [...current, destination as Destination]);
      }

      const post: Post = {
        id: `local-${Date.now()}`,
        destinationId: destination.id,
        title: input.title.trim(),
        opinion: input.opinion.trim(),
        mood: input.mood,
        tags: input.tags,
        budget: input.budget,
        skipTip: input.skipTip.trim(),
        photos: input.photos,
        author: {
          name: input.name.trim(),
          handle: handleFrom(input.name),
          initials: initialsFrom(input.name),
          colors: paletteFor(input.name),
        },
        tripType: "Your trip",
        dateLabel: "Just now",
        likes: 0,
        isLocal: true,
      };

      setLocalPosts((current) => [post, ...current]);
      setProfileName(post.author.name);
      return post;
    },
    [destinations]
  );

  const likeCountFor = useCallback(
    (post: Post) => post.likes + (likedIds.has(post.id) ? 1 : 0),
    [likedIds]
  );

  const getDestination = useCallback(
    (id: string) => destinations.find((destination) => destination.id === id),
    [destinations]
  );

  const value = useMemo<TripValue>(
    () => ({
      posts,
      destinations,
      likedIds,
      savedIds,
      profileName,
      publish,
      toggleLike,
      toggleSave,
      likeCountFor,
      getDestination,
    }),
    [posts, destinations, likedIds, savedIds, profileName, publish, toggleLike, toggleSave, likeCountFor, getDestination]
  );

  return <TripContext.Provider value={value}>{children}</TripContext.Provider>;
}

export function useTrips(): TripValue {
  const context = useContext(TripContext);
  if (!context) throw new Error("useTrips must be used inside TripStoreProvider");
  return context;
}
