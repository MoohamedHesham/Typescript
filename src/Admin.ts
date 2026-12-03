import { User } from "./User.js";
import type { NoteBook } from "./NoteBook.js";
import type { Note } from "./Note.js";


// 2. Inheritance - Admin  User

export class Admin extends User {
  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number
  ) {
    super(id, name, email, password, phone, age);
  }


  public manageNotes(
    notebook: NoteBook,
    action: "view" | "edit" | "delete",
    noteId?: number,
    newContent?: string
  ): void {
    switch (action) {
      case "view":
        console.log(`[Admin ${this.name}] Notes in "${notebook.name}":`);
        notebook.getNotes().forEach((n: Note) =>
          console.log(`  #${n.id} ${n.title} -> ${n.preview()}`)
        );
        break;

      case "edit": {
        const note = noteId !== undefined ? notebook.getNote(noteId) : undefined;
        if (!note || newContent === undefined) {
          console.log(`[Admin ${this.name}] Note not found or no content given.`);
          return;
        }
        note.content = newContent;
        console.log(`[Admin ${this.name}] Note #${note.id} edited.`);
        break;
      }

      case "delete": {
        const removed = noteId !== undefined && notebook.removeNote(noteId);
        console.log(
          removed
            ? `[Admin ${this.name}] Note #${noteId} deleted.`
            : `[Admin ${this.name}] Note #${noteId} not found.`
        );
        break;
      }
    }
  }


  public override displayInfo(): void {
    console.log("Role  : Admin");
    super.displayInfo();
  }
}
