# Steps

## Setting up

1. Create app.js file
2. npm init
3. Install express and mongoose
4. Create basic express server
5. Connect to database

## Tour routes

1. Create Tour model
2. Create route for getting all tours
3. Create route for creating a tour
4. Create tourController
5. Create tourRouter
6. Create route for getting a single tour
7. Create route for updating a tour
8. Create route for deleting a tour

## Error handling

1. Create AppError class
2. Create an error for all unhandled routes
3. Create global error handling middleware
4. Create your own errors
5. Handle error created by mongoose - catchAsync

## User routes

1. Create route for getting all users
2. Create route for getting a user
3. Create route for updating a user
4. Create route for deleting a user

## Authentication

1. Signup
   1. Create new user
   2. Create jwt token
   3. Send the token in response
   4. Hash password before saving (middleware)
   5. Delete passwordConfirm before saving (middleware)
   6. Send the token via cookie also
2. Login
   1. Check if email and password exist
   2. Check if email is valid (if user exists)
   3. Verify the password
   4. Log in (send jwt token)
3. Protected
   1. Check if token is present
   2. Check if cookie is present
   3. Verify the token
   4. Check if user still exists
   5. Check if password is changed after token is issued
4. Forgot password
   1. Check if email exists
   2. Get user based on posted email
   3. Generate random reset token
   4. Send the token to user's email
5. Reset password
   1. Get user based on the token
   2. If user exists, update the password
   3. Update password changed at property (middleware)
   4. Log the user in
6. Update password

# Notes

## Model.find()

- returns an array of documents
- return an empty array if no documents are found

## Model.findById()

- return a document
- error occurs if the id is in wrong format
- empty null if the id is correct format but document is not found

# Error handling

1. no matches in getting all tours
2. invalid id error
3. id format correct but does not exist
4. validation error - creating or updating documents
