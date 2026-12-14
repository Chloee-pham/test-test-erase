import { ERROR_MESSAGES } from "./assets/error-messages";

export function sayHello(name: string): string {
  if (typeof name !== "string") {
    throw new Error(ERROR_MESSAGES.stringError);
  }
  return `Hello ${name.toUpperCase()}`;
}

// console.log(sayHello(true));

// console.log("finished ...");
