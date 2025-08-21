const playlists = require("../models/playlistsModel")

const testeController = { 
    //GET /
    teste: (req, res)=>{
        res.send('Hello world!')
    },
    //GET /playlists
    index: (req, res)=>{
        res.json(playlists)
    },
    //GET /playlists/:id
    show: (req,res)=>{
        const id = req.params.id
        const playlist = playlists.find(playlist=> playlist.id === Number(id))
        if(!playlist){
            res.status(404).json({message: "Playlist Not Found!"})
        }else{
            res.json(playlist)
        }
    },
    //POST /playlists
    create: (req,res)=>{
        const {nome, tags, musicas}= req.body
        const newPlaylist = {
            id: Math.floor(Math.random()*99999),
            nome,
            tags,
            musicas
        }
        playlists.push(newPlaylist)
        res.status(201).json({message: "Playlist criada com sucesso!"})        
    },
    //PUT /playlists/:id/update
    update: (req,res)=>{
        const id = req.params.id
        const {nome, tags} = req.body
        const indexPlaylist = playlists.findIndex(playlist=> playlist.id === +id)
        if(indexPlaylist === -1){
            return res.status(404).json({message: "Playlist not Found!"})
        }
        if(nome) playlists[indexPlaylist].nome = nome
        if(tags) playlists[indexPlaylist].tags = tags
        res.status(201).json(playlists[indexPlaylist])

    },
    //DELETE /playlists/:id
    deletePlaylist: (req,res)=>{
        const id = req.params.id
        const playlist = playlists.findIndex(playlist=> playlist.id === +id)
        playlists.splice(playlist, 1)
        res.status(200).json({message: "Playlist excluida com sucesso!"})
    },
    //POST /playlists/:id/addMusic
    addMusic: (req,res)=>{
        const id = req.params.id
        const {titulo, ano, artista, album} = req.body
        const indexPlaylist = playlists.find(playlist=> playlist.id === +id)
        if(!indexPlaylist){
            res.status(404).json({message: "Playlist not Found!"})
        }
        const newMusic = {
            id: Math.floor(Math.random()*99999),
            titulo,
            ano,
            artista,
            album
        }
        indexPlaylist.musicas.push(newMusic)
        res.status(201).json(newMusic)
    },
    //DELETE /playlists/:id/delete/:music
    deleteMusic: (req,res)=>{
        const id = req.params.id
        const idMusic = req.params.musicId
        const indexPlaylist = playlists.find(playlist => playlist.id === +id)
        const indexMusic = indexPlaylist.musicas.find(music => music.id === +idMusic)
        

        if(!indexMusic){
            res.status(404).json({message: "Music not Found!"})
        }
        indexPlaylist.musicas.splice(indexMusic, 1)
        res.status(200).json({message: "Music deleted with succsess"})
    }

}

module.exports = testeController