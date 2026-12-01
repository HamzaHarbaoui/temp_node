// // // const name = require("./keys.js");
// // // const doors = require("./doors.js");
// // // doors.sayMyName("Hamza");
// // // doors.sayMyName(name.peter);
// // // doors.sayMyName(name.jhon);

// // const os = require("os");

// // //info about current user

// // const info = os.userInfo();
// // console.log(info);

// // //Method that returns the system uptime in hours
// // console.log(`The system up time is ${os.uptime() / 36000} hours`);

// // const currentos = {
// //   name: os.type(),
// //   release: os.release(),
// //   totalmem: os.totalmem() / 1024 / 1024 / 1024,
// //   freemem: os.freemem() / 1024 / 1024 / 1024,
// // };
// // console.log(currentos);

// const path = require("path");
// console.log(path.sep);

// const fs = require("fs");
// const first = fs.readFileSync("./content/text.txt", "utf-8");
// const second = fs.readFileSync("./content/text1.txt", "utf-8");
// console.log(first, second);

// fs.writeFileSync(
//   "./content/result.txt",
//   `here is the result : ${first} and : ${second}`,
// );
// console.log(fs.readFileSync("./content/result.txt", "utf8"));

// const { writeFile, readFile } = require("fs");
// readFile("./content/text.txt", "utf8", (err, result) => {
//   if (err) {
//     console.log(err);
//     return;
//   }
//   const first = result;
//   readFile("./content/text1.txt", "utf8", (err, result) => {
//     if (err) {
//       console.log(err);
//       return;
//     }
//     const second = result;
//     writeFile(
//       "./content/result-asy.txt",
//       `here is the result ${first} and ${second}`,
//       (err, result) => {
//         if (err) {
//           console.log(err);
//           return;
//         }
//         console.log(result);
//       },
//     );
//   });
// });

// const http = require("http");
// const server = http.createServer((req, res) => {
//   if (req.url === "/") res.end("welcome to our home page");
//   if (req.url === "/about") res.end("you are in about page");
// });
// server.listen(5000);

const _ = require("lodash");
const items = [1, [2, [3, [4]]]];
const newItems = _.flattenDeep(items);
console.log(newItems);
