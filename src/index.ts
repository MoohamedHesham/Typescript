import { User } from "./User.js";
import { Admin } from "./Admin.js";
import { NoteBook } from "./NoteBook.js";
import { Note } from "./Note.js";
import { Storage } from "./Storage.js";

//  1. User 
console.log("===== 1. User =====");
const user = new User(1, "Ahmed Ali", "ahmed@mail.com", "123456", "01012345678", 25);
user.displayInfo();


try {
  new User(2, "Kid", "kid@mail.com", "pass", "01000000000", 15);
} catch (err) {
  console.log("Error:", (err as Error).message);
}

//  4. Composition: NoteBook &  Notes 
console.log("\n===== 4. Composition (NoteBook - Note) =====");
const workBook = new NoteBook(1, "Work");
const studyBook = new NoteBook(2, "Study");

//  6. Association: each Note has an author (User) 
const n1 = workBook.addNote("Meeting", "Team meeting on Sunday at 10 AM in room 3", user);
workBook.addNote("Tasks", "Finish the TypeScript assignment", user);
studyBook.addNote("OOP", "Inheritance, Composition, Aggregation, Association", user);

console.log(`"${workBook.name}" has ${workBook.getNotes().length} notes`);
workBook.removeNote(2);
console.log(`After removeNote(2): ${workBook.getNotes().length} note(s)`);

//  3. Note.preview() + 6. Association 
console.log("\n===== 3. Note preview / 6. Association =====");
console.log("Preview :", n1.preview());
console.log("Author  :", n1.author.name, "| userId:", n1.userId);

//  5. Aggregation: User owns multiple notebooks 
console.log("\n===== 5. Aggregation (User - NoteBook) =====");
user.addNotebook(workBook);
user.addNotebook(studyBook);
console.log("User notebooks:", user.getNotebooks().map((nb) => nb.name));
user.removeNotebook(2);
console.log("After removing Study from user:", user.getNotebooks().map((nb) => nb.name));
console.log("Study notebook still exists:", studyBook.name, "-", studyBook.getNotes().length, "note(s)");

//  2. Inheritance: Admin extends User 
console.log("\n===== 2. Inheritance (Admin extends User) =====");
const admin = new Admin(10, "Sara Admin", "admin@mail.com", "admin123", "01198765432", 35);
admin.displayInfo();
console.log("admin instanceof User:", admin instanceof User);
admin.manageNotes(workBook, "view");
admin.manageNotes(workBook, "edit", 1, "Meeting moved to Monday at 11 AM");
admin.manageNotes(workBook, "view");
admin.manageNotes(workBook, "delete", 1);
admin.manageNotes(workBook, "delete", 99);

//  7. Generics: Storage<T> 
console.log("\n===== 7. Generics (Storage<T>) =====");
const numbers = new Storage<number>();
numbers.addItem(10);
numbers.addItem(20);
numbers.addItem(30);
numbers.removeItem(20);
console.log("Storage<number>:", numbers.getAllItems());

const names = new Storage<string>();
names.addItem("Ali");
names.addItem("Mona");
console.log("Storage<string>:", names.getAllItems());

const users = new Storage<User>();
users.addItem(user);
users.addItem(admin);
console.log("Storage<User>:", users.getAllItems().map((u) => u.name));

const notes = new Storage<Note>();
studyBook.getNotes().forEach((n) => notes.addItem(n));
console.log("Storage<Note>:", notes.getAllItems().map((n) => n.title));
