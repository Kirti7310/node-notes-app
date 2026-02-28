const fs= require('fs').promises;

async function getNotes()
{
    try {

        const data = await fs.readFile('notes.json','utf-8');
        return JSON.parse(data);
        
    } catch  {
        return[];
    }
}

async function addNote(note)
{
    const notes = await getNotes();
    notes.push(note);
    await fs.writeFile('notes.json', JSON.stringify(notes));

}

module.exports = { addNote , getNotes };