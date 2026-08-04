import { useState, useEffect, useCallback } from 'react';
import type {
  Animal,
  Shelter,
  Resource,
  Donation,
  ReunificationRequest,
} from '../types';
import {
  ANIMALS,
  SHELTERS,
  RESOURCES,
  DONATIONS,
  REUNIFICATION_REQUESTS,
} from '../data/mockData';

function loadFromStorage<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T[]) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, data: T[]): void {
  localStorage.setItem(key, JSON.stringify(data));
}

export function useAnimals() {
  const [animals, setAnimals] = useState<Animal[]>(() =>
    loadFromStorage('animals', ANIMALS)
  );

  useEffect(() => {
    saveToStorage('animals', animals);
  }, [animals]);

  const addAnimal = useCallback((animal: Animal) => {
    setAnimals((prev) => [...prev, animal]);
  }, []);

  const updateAnimal = useCallback((updated: Animal) => {
    setAnimals((prev) =>
      prev.map((a) => (a.id === updated.id ? updated : a))
    );
  }, []);

  return { animals, addAnimal, updateAnimal };
}

export function useShelters() {
  const [shelters, setShelters] = useState<Shelter[]>(() =>
    loadFromStorage('shelters', SHELTERS)
  );

  useEffect(() => {
    saveToStorage('shelters', shelters);
  }, [shelters]);

  const addShelter = useCallback((shelter: Shelter) => {
    setShelters((prev) => [...prev, shelter]);
  }, []);

  const updateShelter = useCallback((updated: Shelter) => {
    setShelters((prev) =>
      prev.map((s) => (s.id === updated.id ? updated : s))
    );
  }, []);

  return { shelters, addShelter, updateShelter };
}

export function useResources() {
  const [resources, setResources] = useState<Resource[]>(() =>
    loadFromStorage('resources', RESOURCES)
  );

  useEffect(() => {
    saveToStorage('resources', resources);
  }, [resources]);

  const addResource = useCallback((resource: Resource) => {
    setResources((prev) => [...prev, resource]);
  }, []);

  const updateResource = useCallback((updated: Resource) => {
    setResources((prev) =>
      prev.map((r) => (r.id === updated.id ? updated : r))
    );
  }, []);

  return { resources, addResource, updateResource };
}

export function useDonations() {
  const [donations, setDonations] = useState<Donation[]>(() =>
    loadFromStorage('donations', DONATIONS)
  );

  useEffect(() => {
    saveToStorage('donations', donations);
  }, [donations]);

  const addDonation = useCallback((donation: Donation) => {
    setDonations((prev) => [...prev, donation]);
  }, []);

  const updateDonation = useCallback((updated: Donation) => {
    setDonations((prev) =>
      prev.map((d) => (d.id === updated.id ? updated : d))
    );
  }, []);

  return { donations, addDonation, updateDonation };
}

export function useReunificationRequests() {
  const [requests, setRequests] = useState<ReunificationRequest[]>(() =>
    loadFromStorage('reunifications', REUNIFICATION_REQUESTS)
  );

  useEffect(() => {
    saveToStorage('reunifications', requests);
  }, [requests]);

  const addRequest = useCallback((request: ReunificationRequest) => {
    setRequests((prev) => [...prev, request]);
  }, []);

  const updateRequest = useCallback((updated: ReunificationRequest) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === updated.id ? updated : r))
    );
  }, []);

  return { requests, addRequest, updateRequest };
}
