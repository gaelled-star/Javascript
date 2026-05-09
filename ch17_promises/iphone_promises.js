function behaviorPromise(isWellBehaved) {
  return new Promise((resolve, reject) => {
    console.log("Mom is thinking...");

    setTimeout(() => {
      if (isWellBehaved) {
        resolve("Mom bought you a new phone!");
      } else {
        reject("No phone because you misbehaved.");
      }
    }, 2000);
  });
}

// behaviorPromise(false)
//   .then((message) => {
//     console.log("Mother's promise fulfilled: " + message);
//   })
//   .catch((error) => {
//     console.log("Mother's promise failed: " + error);
//   });

 async function checkPromise() {
  try {
    const message = await behaviorPromise(true);
    console.log("Mother's promise fulfilled: " + message );
  } catch (error) {
    console.log("Mother's promise failed: " + error);
  }
}

checkPromise()