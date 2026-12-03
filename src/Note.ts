import type { User } from "./User.js";


// 3. Class - Note

export class Note {
  public readonly id: number;
  public title: string;
  public content: string;
  public readonly author: User; // association (reference to User)

  constructor(id: number, title: string, content: string, author: User) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.author = author;
  }


  public get userId(): number {
    return this.author.id;
  }


  public preview(length: number = 20): string {
    return this.content.length > length
      ? this.content.substring(0, length) + "..."
      : this.content;
  }
}
