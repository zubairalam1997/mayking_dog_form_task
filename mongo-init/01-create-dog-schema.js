db = db.getSiblingDB("dog_form");

db.createCollection("dogs", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "dogName",
        "dogBreed",
        "primaryColor",
        "dogDOB",
        "dogGender",
        "dogOwnerName",
        "dogOwnerEmail",
        "dogOwnerAddress",
        "city",
        "state",
        "postalCode",
        "phoneNum"
      ],
      properties: {
        dogName: {
          bsonType: "string",
          minLength: 3,
          description: "Dog name is required and must be at least 3 characters"
        },
        dogBreed: {
          bsonType: "string",
          description: "Dog breed is required"
        },
        primaryColor: {
          enum: ["black", "white", "brown", "gray"],
          description: "Primary color must be black, white, brown, or gray"
        },
        secondaryColor: {
          enum: ["", "black", "white", "brown", "gray"],
          description: "Secondary color must be empty, black, white, brown, or gray"
        },
        dogDOB: {
          bsonType: "date",
          description: "Dog DOB is required and must be a date"
        },
        dogGender: {
          enum: ["male", "female"],
          description: "Dog gender must be male or female"
        },
        Neutered: {
          bsonType: "bool"
        },
        spayed: {
          bsonType: "bool"
        },
        dogOwnerName: {
          bsonType: "string",
          description: "Owner name is required"
        },
        dogOwnerEmail: {
          bsonType: "string",
          pattern: "^\\S+@\\S+\\.\\S+$",
          description: "Owner email must be valid"
        },
        dogOwnerAddress: {
          bsonType: "string",
          description: "Owner address is required"
        },
        city: {
          bsonType: "string",
          description: "City is required"
        },
        state: {
          bsonType: "string",
          description: "State is required"
        },
        postalCode: {
          bsonType: "string",
          pattern: "^\\d+$",
          description: "Postal code must contain numbers only"
        },
        phoneNum: {
          bsonType: "string",
          pattern: "^\\d{10}$",
          description: "Phone number must be exactly 10 digits"
        },
        createdAt: {
          bsonType: "date"
        },
        updatedAt: {
          bsonType: "date"
        }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});

db.dogs.createIndex({ dogOwnerEmail: 1 });
db.dogs.createIndex({ createdAt: -1 });
