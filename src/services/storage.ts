import { TripPlan } from '../types';

const STORAGE_KEY_TRIPS = 'routesetu_saved_trips';
const STORAGE_KEY_CURRENT = 'routesetu_current_trip';

export function getSavedTrips(): TripPlan[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_TRIPS);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse saved trips', e);
    return [];
  }
}

export function saveTrip(trip: TripPlan): void {
  try {
    const trips = getSavedTrips();
    const existingIndex = trips.findIndex((t) => t.id === trip.id);
    if (existingIndex >= 0) {
      trips[existingIndex] = trip;
    } else {
      trips.unshift(trip);
    }
    localStorage.setItem(STORAGE_KEY_TRIPS, JSON.stringify(trips));
  } catch (e) {
    console.error('Failed to save trip', e);
  }
}

export function deleteSavedTrip(tripId: string): void {
  try {
    const trips = getSavedTrips().filter((t) => t.id !== tripId);
    localStorage.setItem(STORAGE_KEY_TRIPS, JSON.stringify(trips));
  } catch (e) {
    console.error('Failed to delete saved trip', e);
  }
}

export function getStoredCurrentTrip(): TripPlan | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CURRENT);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setStoredCurrentTrip(trip: TripPlan | null): void {
  try {
    if (!trip) {
      localStorage.removeItem(STORAGE_KEY_CURRENT);
    } else {
      localStorage.setItem(STORAGE_KEY_CURRENT, JSON.stringify(trip));
    }
  } catch (e) {
    console.error('Failed to store current trip', e);
  }
}
