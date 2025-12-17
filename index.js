// use books
// switched to db books
// db.createCollection("book")
// { ok: 1 }
// db.getName()
// books
// db.createCollection("authors")
// { ok: 1 }
// db.createCollection("members")
// { ok: 1 }
// db.createCollection("orders")
// { ok: 1 }
// > 1 | db.book.insertMany([{book: `O‘tgan Kunlar`, author: `Abdulla Qodiriy`, genre: `Roman`, year of publication: `1925`, number of copies: `4`}])
//     |                                                                                          ^
// db.book.insertMany([
//   {
//     book: "O‘tgan Kunlar",
//     author: "Abdulla Qodiriy",
//     genre: "Roman",
//     year_of_publication: 1925,
//     number_of_copies: 4       
//   }
// ]);
// {
//   acknowledged: true,
//   insertedIds: {
//     '0': ObjectId('6941967078a19e49fbb5932d')
//   }
// }
// db.book.insertMany([
//   {
//     book: "Bobur va Vatandoshlar",
//     author: "Sardor Yo‘ldosh",
//     genre: "Tarixiy roman",
//     year_of_publication: 2010,
//     number_of_copies: 6
//   },
//   {
//     book: "Navbahor Qissalari",
//     author: "Gulchehra Islomova",
//     genre: "Qissa va hikoya",
//     year_of_publication: 2004,
//     number_of_copies: 3
//   },
//   {
//     book: "Sohilga Qarab",
//     author: "Erkin Tursunov",
//     genre: "She’rlar to‘plami",
//     year_of_publication: 1998,
//     number_of_copies: 5
//   },
//   {
//     book: "Shahar va Tunlar",
//     author: "Dilorom Azizova",
//     genre: "Zamonaviy adabiyot",
//     year_of_publication: 2018,
//     number_of_copies: 2
//   },
//   {
//     book: "Xalqning Ovozi",
//     author: "Sayyora Normatova",
//     genre: "Esse/Publitsistika",
//     year_of_publication: 2012,
//     number_of_copies: 7
//   }
// ]);
// {
//   acknowledged: true,
//   insertedIds: {
//     '0': ObjectId('694196f478a19e49fbb5932e'),
//     '1': ObjectId('694196f478a19e49fbb5932f'),
//     '2': ObjectId('694196f478a19e49fbb59330'),
//     '3': ObjectId('694196f478a19e49fbb59331'),
//     '4': ObjectId('694196f478a19e49fbb59332')
//   }
// }
// db.authors.insertMany([
//   {
//     name: "Sardor Yo‘ldosh",
//     birth_year: 1980,       
//     main_genre: "Tarixiy roman"
//   },
//   {
//     name: "Gulchehra Islomova",
//     birth_year: 1975,
//     main_genre: "Qissa va hikoya"
//   },
//   {
//     name: "Erkin Tursunov",
//     birth_year: 1968,
//     main_genre: "She’rlar"
//   },
//   {
//     name: "Dilorom Azizova",
//     birth_year: 1985,
//     main_genre: "Zamonaviy adabiyot"
//   },
//   {
//     name: "Sayyora Normatova",
//     birth_year: 1972,
//     main_genre: "Esse/Publitsistika"
//   }
// ]);
// {
//   acknowledged: true,
//   insertedIds: {
//     '0': ObjectId('6941974378a19e49fbb59333'),
//     '1': ObjectId('6941974378a19e49fbb59334'),
//     '2': ObjectId('6941974378a19e49fbb59335'),
//     '3': ObjectId('6941974378a19e49fbb59336'),
//     '4': ObjectId('6941974378a19e49fbb59337')
//   }
// }
// db.members.insertMany([
//   {
//     name: "Ali Ahmadov",
//     age: 25,
//     membership_date: new Date("2023-01-15")
//   },
//   {
//     name: "Nilufar Karimova",
//     age: 30,
//     membership_date: new Date("2022-06-10")
//   },
//   {
//     name: "Jasur Islomov",
//     age: 22,
//     membership_date: new Date("2023-09-01")
//   },
//   {
//     name: "Gulchehra To‘raeva",
//     age: 28,
//     membership_date: new Date("2021-11-20")
//   },
//   {
//     name: "Rustam Qodirov",
//     age: 35,
//     membership_date: new Date("2020-03-05")
//   }
// ]);
// {
//   acknowledged: true,
//   insertedIds: {
//     '0': ObjectId('6941978578a19e49fbb59338'),
//     '1': ObjectId('6941978578a19e49fbb59339'),
//     '2': ObjectId('6941978578a19e49fbb5933a'),
//     '3': ObjectId('6941978578a19e49fbb5933b'),
//     '4': ObjectId('6941978578a19e49fbb5933c')
//   }
// }
// db.orders.insertMany([
//   {
//     member_name: "Ali Ahmadov",
//     book_name: "Bobur va Vatandoshlar",
//     order_date: new Date("2025-12-01"),
//     order_quantity: 1
//   },
//   {
//     member_name: "Nilufar Karimova",
//     book_name: "Navbahor Qissalari",
//     order_date: new Date("2025-11-25"),
//     order_quantity: 2
//   },
//   {
//     member_name: "Jasur Islomov",
//     book_name: "Sohilga Qarab",
//     order_date: new Date("2025-12-10"),
//     order_quantity: 1
//   },
//   {
//     member_name: "Gulchehra To‘raeva",
//     book_name: "Shahar va Tunlar",
//     order_date: new Date("2025-12-05"),
//     order_quantity: 3
//   },
//   {
//     member_name: "Rustam Qodirov",
//     book_name: "Xalqning Ovozi",
//     order_date: new Date("2025-12-12"),
//     order_quantity: 2
//   }
// ]);
// {
//   acknowledged: true,
//   insertedIds: {
//     '0': ObjectId('694197ae78a19e49fbb5933d'),
//     '1': ObjectId('694197ae78a19e49fbb5933e'),
//     '2': ObjectId('694197ae78a19e49fbb5933f'),
//     '3': ObjectId('694197ae78a19e49fbb59340'),
//     '4': ObjectId('694197ae78a19e49fbb59341')
//   }
// }
// db.book.find({ author: "Abdulla Qodiriy" });
// {
//   _id: ObjectId('6941967078a19e49fbb5932d'),
//   book: 'O‘tgan Kunlar',
//   author: 'Abdulla Qodiriy',
//   genre: 'Roman',
//   year_of_publication: 1925,
//   number_of_copies: 4
// }
// db.members.insertOne({
//   name: "Sardor Xasanov",
//   age: 27,
//   membership_date: new Date("2025-12-16")
// });
// {
//   acknowledged: true,
//   insertedId: ObjectId('694198b278a19e49fbb59342')
// }

// const memberName = "Sardor Xasanov";
// const bookName = "Shahar va Tunlar";
// const orderQuantity = 1;
// const orderDate = new Date();
// const member = db.members.findOne({ name: memberName });
// if (!member) {
//   print("Siz azo emassiz");
// } else {
//   const book = db.book.findOne({ book: bookName });
//   if (!book) {
//     print("kitob yetarli emas");
//   } else {
//     db.orders.insertOne({
//       member_name: memberName,
//       book_name: bookName,
//       order_date: orderDate,
//       order_quantity: orderQuantity
//     });
//     print("Buyurtma muvaffaqiyatli qo‘shildi!");
//   }
// }
// Buyurtma muvaffaqiyatli qo‘shildi!
// db.orders.aggregate([{ $group: { _id: "$book_name",total_orders: { $sum: "$order_quantity" } } }, { $sort: { total_orders: -1 } },{ $limit: 5 }]);
// {
//   _id: 'Shahar va Tunlar',
//   total_orders: 4
// }
// {
//   _id: 'Navbahor Qissalari',
//   total_orders: 2
// }
// {
//   _id: 'Xalqning Ovozi',
//   total_orders: 2
// }
// {
//   _id: 'Sohilga Qarab',
//   total_orders: 1
// }
// {
//   _id: 'Bobur va Vatandoshlar',
//   total_orders: 1
// }
// db.members.aggregate([{$group: {_id: "$age", total_members: { $sum: 1 }  }},{ $sort: { _id: 1 } }]);
// {
//   _id: 22,
//   total_members: 1
// }
// {
//   _id: 25,
//   total_members: 1
// }
// {
//   _id: 27,
//   total_members: 1
// }
// {
//   _id: 28,
//   total_members: 1
// }
// {
//   _id: 30,
//   total_members: 1
// }
// {
//   _id: 35,
//   total_members: 1
// }
// db.members.aggregate([{$group: {_id: "$age", total_members: { $sum: 1 }  }},{ $sort: { _id: 1 } }]);
// {
//   _id: 22,
//   total_members: 1
// }
// {
//   _id: 25,
//   total_members: 1
// }
// {
//   _id: 27,
//   total_members: 1
// }
// {
//   _id: 28,
//   total_members: 1
// }
// {
//   _id: 30,
//   total_members: 1
// }
// {
//   _id: 35,
//   total_members: 1
// }
// db.members.countDocuments();
// 6
// db.orders.aggregate([ { $group: {_id: "$member_name", total_orders: { $sum: "$order_quantity" } }},{ $sort: { total_orders: -1 } },{ $limit: 1 }]);
