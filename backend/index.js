const express = require('express');
const app = express();
// const mongoose = require("mongoose");
// const bodyParser = require('body-parser');
const cors = require('cors');
const port = process.env.PORT || 3000;
require('dotenv').config()
// const connection = require("./db")

// database connection
// connection();

// middleware
app.use(express.json())
app.use(cors())
app.use(express.urlencoded())
// app.use(bodyParser.json())

// users: jeetum514
// password: Pt0Cgw4ynAOeCYaW


const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const { default: mongoose } = require('mongoose');
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@job-recommender-project.fmjubmp.mongodb.net/?retryWrites=true&w=majority`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    // create db
    const database = client.db("JobRecommender");
    const jobsCollections = database.collection("Jobs");
    const userCollections = database.collection("Users")

    // post a job
    app.post("/post-job", async(req, res) => {
      const body = req.body;
      body.createdAt = new Date();
      // console.log(body)
      const result = await jobsCollections.insertOne(body);
      if(result.insertedId){
        return res.status(200).send(result);
      }else{
        return res.status(404).send({
          message: "can not insert! try again later",
          status: false
        })
      }
    })

    // const userSchema = new mongoose.Schema({
    //   name: String,
    //   email: String,
    //   password: String,
    // })

    // const User = new mongoose.model("User", userSchema)
    

    // app.post("/login", (req, res)=>{
    //   res.send("My API login")
    // })


    // app.post("/signup", (req, res)=>{
    //   console.log(req.body)
    // })

    app.post("/signup",async(req,res)=>{
      const body = req.body;
      body.createdAt = new Date();
      console.log(body)
      const result = await userCollections.insertOne(body);
      if(result.insertedId){
        return res.status(200).send(result);
      }else{
        return res.status(404).send({
          message: "user not created! try again later",
          status: false
        })
      }
    })

    
    app.post("/login", async(req, res)=>{

      const body = req.body;
      console.log(body)

    })

    // app.post("/login",async(req,res)=>{
    //   const body = req.body;
    //   body.createdAt = new Date();
    //   console.log(body)
    //   const result = await userCollections.insertOne(body);
    //   if(result.insertedId){
    //     return res.status(200).send(result);
    //   }else{
    //     return res.status(404).send({
    //       message: "user not logged! try again later",
    //       status: false
    //     })
    //   }
    // })

  //   app.post("/login", async (req, res) => {
  //     try {
  //         const body = req.body;
  //         body.createdAt = new Date();
          
  //         // Check if the user exists in the database
  //         const existingUser = await userCollections.findOne({ username: body.username });
  //         if (!existingUser) {
  //             return res.status(404).send({
  //                 message: "User does not exist.",
  //                 status: false
  //             });
  //         }
  
  //         // If user exists, proceed with login
  //         const result = await userCollections.insertOne(body);
  //         if (result.insertedId) {
  //             return res.status(200).send(result);
  //         } else {
  //             return res.status(500).send({
  //                 message: "Failed to log in. Please try again later.",
  //                 status: false
  //             });
  //         }
  //     } catch (error) {
  //         console.error("Error occurred during login:", error);
  //         return res.status(500).send({
  //             message: "Internal server error. Please try again later.",
  //             status: false
  //         });
  //     }
  // });
  

    app.get("/all-users",async(req,res)=>{
      const result = await userCollections.find({}).toArray();
      if(result){
        return res.status(200).send(result);
      }else{
        return res.status(404).send({
          message: "can not insert! try again later",
          status: false
        })
      }
    })


    // get all jobs
    app.get("/all-jobs", async(req, res) => {
      const jobs = await jobsCollections.find({}).toArray()
      res.send(jobs);
    })

    // get single job using id
    app.get("/all-jobs/:id", async(req, res) => {
      const id = req.params.id;
      const job = await jobsCollections.findOne({
        _id: new ObjectId(id)
      })
      res.send(job)
    })

    // get jobs by email
    app.get("/myJobs/:email", async(req, res) => {
      // console.log(req.params.email)
      const jobs = await jobsCollections.find({postedBy : req.params.email}).toArray();
      res.send(jobs)
    })

    // delete a job
    app.delete("/job/:id", async(req, res) => {
      const id = req.params.id;
      const filter = {_id: new ObjectId(id)}
      const result = await jobsCollections.deleteOne(filter);
      res.send(result)
    })

    // update a job
    app.patch("/update-job/:id", async(req, res) => {
      const id = req.params.id;
      const jobData = req.body;
      const filter = {_id: new ObjectId(id)};
      const options = { upsert: true };
      const updateDoc = {
        $set: {
          ...jobData
        },
      };

      const result = await jobsCollections.updateOne(filter, updateDoc, options);
      res.send(result)
    })

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Server is running!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);


app.get('/', (req, res) => {
  res.send('Hello Developer!') 
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})