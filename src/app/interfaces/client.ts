// It is recommended to start interface property names with lowercase letters.
// This follows TypeScript and Angular naming conventions, improves readability,
// and prevents confusion with class names or types, which typically start with uppercase letters.
export interface Client {
  id?: string; // It is recommended to handle the ID as a string instead of a number.
  name: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
}
