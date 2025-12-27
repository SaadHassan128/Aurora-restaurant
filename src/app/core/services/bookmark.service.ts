import { Injectable, signal } from '@angular/core';
import { Bookmark, Collection, DEFAULT_COLLECTIONS } from '../models/bookmark.model';
import { Recipe } from '../models/recipe.model';

@Injectable({
  providedIn: 'root'
})
export class BookmarkService {
  private readonly STORAGE_KEY = 'aurora_bookmarks';
  private readonly COLLECTIONS_KEY = 'aurora_collections';

  // Signals for reactive state
  bookmarks = signal<Bookmark[]>([]);
  collections = signal<Collection[]>([]);

  constructor() {
    this.loadBookmarks();
    this.loadCollections();
  }

  addBookmark(recipe: Recipe, collectionId: string = 'all'): void {
    const bookmark: Bookmark = {
      id: this.generateId(),
      recipeId: recipe.id,
      recipe: recipe,
      collection: collectionId,
      addedAt: new Date(),
    };

    const current = this.bookmarks();
    this.bookmarks.set([...current, bookmark]);
    this.saveBookmarks();
  }

  removeBookmark(recipeId: string): void {
    const current = this.bookmarks();
    const filtered = current.filter(b => b.recipeId !== recipeId);
    this.bookmarks.set(filtered);
    this.saveBookmarks();
  }

  isBookmarked(recipeId: string): boolean {
    return this.bookmarks().some(b => b.recipeId === recipeId);
  }

  getBookmarksByCollection(collectionId: string): Bookmark[] {
    if (collectionId === 'all') {
      return this.bookmarks();
    }
    return this.bookmarks().filter(b => b.collection === collectionId);
  }

  moveToCollection(bookmarkId: string, newCollectionId: string): void {
    const current = this.bookmarks();
    const updated = current.map(b =>
      b.id === bookmarkId ? { ...b, collection: newCollectionId } : b
    );
    this.bookmarks.set(updated);
    this.saveBookmarks();
  }

  createCollection(name: string, description?: string): void {
    const collection: Collection = {
      id: this.generateId(),
      name,
      description,
      recipeCount: 0,
      createdAt: new Date(),
    };

    const current = this.collections();
    this.collections.set([...current, collection]);
    this.saveCollections();
  }

  deleteCollection(collectionId: string): void {
    // Move bookmarks to 'all' collection
    const current = this.bookmarks();
    const updated = current.map(b =>
      b.collection === collectionId ? { ...b, collection: 'all' } : b
    );
    this.bookmarks.set(updated);
    this.saveBookmarks();

    // Remove collection
    const collections = this.collections();
    const filtered = collections.filter(c => c.id !== collectionId);
    this.collections.set(filtered);
    this.saveCollections();
  }

  exportBookmarks(): string {
    return JSON.stringify(this.bookmarks(), null, 2);
  }

  importBookmarks(json: string): void {
    try {
      const imported = JSON.parse(json) as Bookmark[];
      this.bookmarks.set(imported);
      this.saveBookmarks();
    } catch (error) {
      console.error('Failed to import bookmarks', error);
    }
  }

  private loadBookmarks(): void {
    const json = localStorage.getItem(this.STORAGE_KEY);
    if (json) {
      try {
        const bookmarks = JSON.parse(json);
        this.bookmarks.set(bookmarks);
      } catch (error) {
        console.error('Failed to load bookmarks', error);
      }
    }
  }

  private saveBookmarks(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.bookmarks()));
  }

  private loadCollections(): void {
    const json = localStorage.getItem(this.COLLECTIONS_KEY);
    if (json) {
      try {
        const collections = JSON.parse(json);
        this.collections.set(collections);
      } catch (error) {
        console.error('Failed to load collections', error);
        this.initializeDefaultCollections();
      }
    } else {
      this.initializeDefaultCollections();
    }
  }

  private saveCollections(): void {
    localStorage.setItem(this.COLLECTIONS_KEY, JSON.stringify(this.collections()));
  }

  private initializeDefaultCollections(): void {
    const defaultCols: Collection[] = DEFAULT_COLLECTIONS.map(col => ({
      ...col,
      recipeCount: 0,
      createdAt: new Date(),
    }));
    this.collections.set(defaultCols);
    this.saveCollections();
  }

  private generateId(): string {
    return 'bookmark_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }
}
