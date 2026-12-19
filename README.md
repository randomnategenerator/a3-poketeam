## PokeTeam: Interactive Pokemon Team Builder

This Vite + React project allows users to create a custom Pokemon team from a random Pokemon generator. It implements PokeAPI and NPM CSS animations, as well as several React hooks and components to create a customizable three-page website. Pokemon fans can enjoy building their team and learning more about their favourite Pokemon with this application!

## Live Site

[PokeTeam](https://natedayton.ca/poketeam/)

## Features

### Catch
On the Catch page, users can generate random Pokemon and catch them as they appear. Catching a Pokemon re-generates a new one, and there is no limit to the amount of Pokemon you can catch! 
This page uses the **useState, useEffect,** and **useRef** React hooks. useState is implemented with encountering Pokemon, useEffect provides the button animations, and useRef provides audio feedback for caught Pokemon.  Additionally, this page also uses the CSS Animation NPM module for button animations. 
### Team
On the team page, users can view the Pokemon they've caught. They can see a sprite of the Pokemon, and choose which one to make the 'leader' of the team. When a leader is chosen, the page implements **useState, useEffect,** and **useRef** hooks to update the background of the team page. The colour depends on the Pokemon's type's colour, with a specific colour corresponding to each type. 
### Info
On the Info page, users can view more information about their caught Pokemon. This includes an image of the Pokemon, it's PokeDex number, and it's abilities. Users can also hover over and click on the Pokemon to hear it's cry!
This page implements both **useState** and **useRef** hooks, in addition to the CSS Animation NPM module. useState checks which Pokemon the user currently has selected and displays information accordingly, while useRef handles the Pokemon's cry. Once again, the CSS Animation module is used for light button animations. 
## Built With

- React & Vite
- React Router
- React DOM
- PokeAPI
- CSS Animation Module

## Running the Project

1. Run 'npm install'
2. Run 'npm run dev'
