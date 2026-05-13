# Express MVC Server

This project is a basic server built with Node.js and Express.js.  
The server uses a modular MVC-style structure with separate routes and controllers.

## Technologies

- Node.js
- Express.js
- TypeScript
- MongoDB Atlas
- Mongoose
- dotenv
- EJS
- Passport.js
- express-session
- npm

This update adds:

- MongoDB Atlas connection
- Mongoose integration

The project also requires a MongoDB Atlas connection string. Create a .env file in the root folder of the project and add your MongoDB URI:

MONGO_URI=your_mongodb_atlas_connection_string

The .env file should not be uploaded to GitHub because it contains private database credentials. The repository should only include .env.example as a template.

After installing dependencies and configuring the .env file, start the project in development mode:

npm run dev

If everything is configured correctly, the terminal should show that the server is running and that MongoDB Atlas is connected successfully:

Server is running on port 3000
MongoDB Atlas connected successfully

You can also check the production version of the project. First, build the TypeScript code:

npm run build

Then start the compiled version from the dist folder:

npm start

The main MongoDB products page can be opened in the browser:

http://localhost:3000/mongo-products

This page renders products from the MongoDB Atlas products collection using an EJS template. If the collection contains documents, they will be displayed as styled product cards. If the collection is empty, the page will show a message that no products were found.

To check the standard JSON reading route, use:

curl http://localhost:3000/mongo-products/json

This route reads products from MongoDB using find with projection. The response should include a message, the number of products, and an array of product data.

To check the cursor-based route, use:

curl http://localhost:3000/mongo-products/cursor

This route reads products using a MongoDB cursor. The cursor allows the server to process documents one by one instead of loading the whole collection into memory at once. This is useful for working with large datasets.

You can also view the cursor-based result as an HTML page in the browser:

http://localhost:3000/mongo-products/cursor-page

This page displays the same product data, but the data is received through a cursor and rendered on the server with EJS.

To check the aggregation route, use:

curl http://localhost:3000/mongo-products/stats

This route uses a MongoDB aggregation pipeline to calculate statistics by product category. The aggregation returns the number of products, average price, total price, minimum price, and maximum price for each category.

You can also view the aggregation result as a styled HTML page:

http://localhost:3000/mongo-products/stats-page

This page displays product statistics from MongoDB Atlas in a visual format.

To check creating one document, send a POST request to the insert-one route:

curl -X POST http://localhost:3000/mongo-products/insert-one \
-H "Content-Type: application/json" \
-d "{\"name\":\"Tablet Pro\",\"price\":350,\"category\":\"Electronics\",\"description\":\"A powerful tablet for work and entertainment.\"}"

After this request, check the JSON route again:

curl http://localhost:3000/mongo-products/json

The new product should appear in the response.

To check creating many documents, send a POST request to the insert-many route:

curl -X POST http://localhost:3000/mongo-products/insert-many \
-H "Content-Type: application/json" \
-d "{\"products\":[{\"name\":\"Mouse Pro\",\"price\":45,\"category\":\"Accessories\",\"description\":\"Wireless mouse for daily work.\"},{\"name\":\"USB-C Hub\",\"price\":60,\"category\":\"Accessories\",\"description\":\"Multi-port USB-C hub for laptops.\"}]}"

After this request, open /mongo-products/json again to confirm that both products were added.

To check updating one document, first get a real MongoDB _id from:

curl http://localhost:3000/mongo-products/json

Then replace PRODUCT_ID in the next command with the real _id:

curl -X PATCH http://localhost:3000/mongo-products/update-one/PRODUCT_ID \
-H "Content-Type: application/json" \
-d "{\"price\":777}"

The expected response should show matchedCount: 1 and modifiedCount: 1. After that, check the JSON route again and confirm that the product price was updated.

To check updating many documents, use the update-many route:

curl -X PATCH http://localhost:3000/mongo-products/update-many \
-H "Content-Type: application/json" \
-d "{\"category\":\"Accessories\",\"updateData\":{\"description\":\"Updated by updateMany.\"}}"

This route updates all products with the selected category. After the request, check /mongo-products/json again and confirm that all matching products were updated.

To check replacing one document, copy a real product _id and use it in the replace-one route:

curl -X PUT http://localhost:3000/mongo-products/replace-one/PRODUCT_ID \
-H "Content-Type: application/json" \
-d "{\"name\":\"Replaced Product\",\"price\":999,\"category\":\"Replaced\",\"description\":\"This product was fully replaced.\"}"

Unlike updateOne, replaceOne replaces the whole document, so all required fields should be provided. After the request, check /mongo-products/json again and confirm that the document was fully replaced.

To check deleting one document, copy a real product _id and use it in the delete-one route:

curl -X DELETE http://localhost:3000/mongo-products/delete-one/PRODUCT_ID

The expected response should show deletedCount: 1. After that, check /mongo-products/json again and confirm that the product was removed.

To check deleting many documents, it is better to create test products with a special category first. For example, create products with the category DeleteManyTest, then run:

curl -X DELETE http://localhost:3000/mongo-products/delete-many \
-H "Content-Type: application/json" \
-d "{\"category\":\"DeleteManyTest\"}"

The expected response should show how many documents were deleted. After that, check the JSON route again and confirm that all products with this category were removed.

The most important routes for testing the new MongoDB cursor and aggregation functionality are:

GET /mongo-products/cursor
GET /mongo-products/cursor-page
GET /mongo-products/stats
GET /mongo-products/stats-page

The cursor routes demonstrate optimized document processing, while the aggregation routes demonstrate how MongoDB can calculate statistics directly in the database. These features make the server more efficient when working with larger datasets.