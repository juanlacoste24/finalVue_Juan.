import { defineStore } from 'pinia'
import { ref } from 'vue'

const API = 'http://localhost:3000'

export const useLeagueStore = defineStore('league', () => {
  const clubs    = ref([])
  const matches  = ref([])
  const players  = ref([])


  async function fetchClubs() {
    const res = await fetch(`${API}/clubs`)
    clubs.value = await res.json()
  }

  async function updateClub(club) {
    await fetch(`${API}/clubs/${club.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(club),
    })
    await fetchClubs()
  }

  
  async function fetchMatches() {
    const res = await fetch(`${API}/matches`)
    matches.value = await res.json()
  }

  async function updateMatch(match) {
    await fetch(`${API}/matches/${match.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(match),
    })
    await fetchMatches()
  }

  async function addMatch(match) {
   
    const maxId = matches.value.reduce((m, p) => Math.max(m, p.id), 0)
    match.id = maxId + 1
    await fetch(`${API}/matches`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(match),
    })
    await fetchMatches()
  }

 
  async function fetchPlayers() {
    const res = await fetch(`${API}/players`)
    players.value = await res.json()
  }

  async function addPlayer(player) {
    const maxId = players.value.reduce((m, p) => Math.max(m, p.id), 0)
    player.id = maxId + 1
    await fetch(`${API}/players`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(player),
    })
    await fetchPlayers()
  }

  async function updatePlayer(player) {
    await fetch(`${API}/players/${player.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(player),
    })
    await fetchPlayers()
  }

  async function deletePlayer(id) {
    await fetch(`${API}/players/${id}`, { method: 'DELETE' })
    await fetchPlayers()
  }

  return {
    clubs, matches, players,
    fetchClubs, updateClub,
    fetchMatches, updateMatch, addMatch,
    fetchPlayers, addPlayer, updatePlayer, deletePlayer,
  }
})
