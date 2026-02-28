const { addNote , getNotes } = require('./notes');

const command = process.argv[2];

const value = process.argv[3];

if(command === "add")
{
    addNote(value).then(()=>console.log("Note Added"));

}

if(command === "list")
{
    getNotes().then(notes=> {console.log(notes);

});
}