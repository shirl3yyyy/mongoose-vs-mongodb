console.log("🔥 File is running");
require('dotenv').config();
console.log("MONGO_URI =", process.env.MONGO_URI);


const mongoose = require('mongoose');

mongoose.connect(process.env.MONGO_URI, {   
    useNewUrlParser: true,
    useUnifiedTopology: true
});

mongoose.connection.on('connected', () => { console.log('Mongoose is connected'); });
mongoose.connection.on('error', (err) => { console.log(err.message); });
mongoose.connection.on('disconnected', () => { console.log('Mongoose is disconnected'); });

const personSchema = new mongoose.Schema({
    name: String,
    age: Number,
    favoriteFoods: [String]
});
const person = mongoose.model('person', personSchema);


//create and save a person
function createAndSavePerson(done) {
    const john = new person({ name: 'John Omboto', age: 84, favoriteFoods: ['eggs', 'fish', 'pizza'] });

    john.save(function (err, data) {
        if (err) return done(err);
        done(null, data);
    });
}

//create many records
function createManyPeople(arrayOfPeople, done) {
    person.create(arrayOfPeople, (err, people) => {
        if (err) return done(err);
        done(null, people);
    });
}

//find people by name

function findPeopleByName(personName, done) {
    person.find({ name: personName }, (err, personFound) => {
        if (err) return done(err);
        done(null, personFound);
    });
}

//find one person by food

function findOneByFood(food, done) {
    person.findOne({ favoriteFoods: food }, (err, data) => {
        if (err) return done(err);
        done(null, data);
    });
}


//find person by ID

function findPersonById(personId, done) {
    person.findById(personId, (err, person) => {
        if (err) return done(err);
        done(null, person);
    });


//find, edit, then save

function findEditThenSave(personId, done) {
    const foodToAdd = 'burger';

    person.findById(personId, (err, person) => {
        if (err) return done(err);
        if(!person) return done(new Error('Person not found'));

        person.favoriteFoods.push(foodToAdd);

        //save update
        person.save((err, updatedPerson) => {
            if (err) return done(err);
            done(null, updatedPerson);
        });
    });
}

//delete one person by ID

function removeById(personId, done) {
    person.findByIdAndDelete(personId, (err, removedPerson) => {
        if (err) return done(err);
        done(null, removedPerson);
    });
}

//delete many people

function removeManyPeople(done) {
    person.remove({ name: 'jane' }, (err, response) => {
        if (err) return done(err);
        done(null, response);
    });

//chain query helpers
function queryChain(done) {
    person.find ({ favoriteFoods: 'burrito' })
    .sort({name: 1})
    .limit(2)
    .select({ age: 0 })
    .exec((err, data) => {
        if (err) return done(err);
        done(null, data);
    }); 
}

module.exports = {
    createAndSavePerson,
    createManyPeople,
    findPeopleByName,
    findOneByFood,
    findPersonById,
    findEditThenSave,
    removeById,
    removeManyPeople,
    queryChain
};
    };
}       