import { ERROR_MESSAGES } from "./assets/error-messages";

export function sayHello(name) {
  if (typeof name !== "string") {
    throw new Error(ERROR_MESSAGES.stringError);
  }
  // blabla
  return `Hello ${name.toUpperCase()}`;
}

// console.log(sayHello({name: "susan"}));

// console.log("finished ...");
