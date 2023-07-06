// const http = require('http')
const express = require('express')
const app = express()

app.use(express.json())

let notes = [
    {
        id: 1, 
        content: "HTML is easy", 
        important: true
    },
    {
        id: 2,
        content: "Browser can execute only JavaScript",
        important: false
    },
    { 
        id: 3, 
        content: "GET and POST are the most important methods of HTTP protocol",
        important: true
    }
]


// const app = http.createServer((request, response) => {
//     response.writeHead(200, { 'Content-Type': 'application/json'})
//     response.end(JSON.stringify(notes))
// })

app.get('/', (request, response) => { 
    response.send('<h1>Hello World!</h1>')
})


app.get('/api/notes/:id', (request, response) => {
    const id = Number(request.params.id)
    // console.log(id)
    const note = notes.find(note => note.id === id)
    // console.log(note.id, typeof note.id, id, typeof id, note.id === id)
    
    // console.log(note)
    response.json(notes)


    if(note) { 
        response.json(note)
    } else { 
        response.status(404).end()
    }
})

app.delete('/api/notes/:id', (request, response) => { 
    const id = Number(request.params.id)
    notes = notes.filter(note => note.id !== id)
    
    response.status(204).end()
})

app.post('/api/notes', (request, response) => { 
    const note = request.body 
    console.log(note)
    response.json(note)
})


const PORT = 3001 
// app.listen(PORT)
// console.log(`Server running on port ${PORT}`)
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})



