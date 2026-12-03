import { Note } from "./Note.js";
import type { User } from "./User.js";

// 4. Composition - NoteBook and Note

export class NoteBook {
  public readonly id: number;
  public name: string;
  private notes: Note[] = [];
  private nextNoteId: number = 1;

  constructor(id: number, name: string) {
    this.id = id;
    this.name = name;
  }


  public addNote(title: string, content: string, author: User): Note {
    const note = new Note(this.nextNoteId++, title, content, author);
    this.notes.push(note);
    return note;
  }

  public removeNote(noteId: number): boolean {
    const index = this.notes.findIndex((n) => n.id === noteId);
    if (index === -1) return false;
    this.notes.splice(index, 1);
    return true;
  }

  public getNote(noteId: number): Note | undefined {
    return this.notes.find((n) => n.id === noteId);
  }

  public getNotes(): Note[] {
    return [...this.notes];
  }


  public clear(): void {
    this.notes = [];
  }
}
