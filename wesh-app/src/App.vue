<script setup></script>

<template>
                  <nav>
                    <div class="nav-container">
                      <div id="logo">
                        <router-link to="/">
                          <img src="https://i.ibb.co/6nhfJz5/wish-logo-800.png" alt="logo" />
                        </router-link>
                      </div>
            
                      <ul id="icons">
                        <li>
                          <router-link to="/user-settings">
                            <i class="fas fa-user">👤</i>
                          </router-link>
                        </li>
                        <li>
                          <router-link to="/favorites">
                            <i class="fas fa-heart">❤️</i>
                          </router-link>
                        </li>
                        <li>
                          <router-link to="/shopping-cart">
                            <i class="fas fa-shopping-cart">🛒</i>
                            <span></span>
                          </router-link>
                        </li>
                        <li>
                          <router-link to="/register">register</router-link>
                        </li>
                      </ul>
                    </div>
                    
                    </nav>
                    <router-view></router-view>
</template>

<style scoped>@import url("https://fonts.googleapis.com/css2?family=Ubuntu&display=swap");
* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
  list-style: none;
  font-family: "Ubuntu", sans-serif;
}

body {
  margin: 0 auto;
  background: rgba(254, 254, 254, 0.8);
  padding-bottom: 4rem;
  color: #333;
  overflow-x: hidden;
}

h1 {
  padding: 6rem 0 0 2.4rem;
}

a,
a:visited {
  color: #333;
}

button {
  border: none;
  background: none;
  outline: none;
  cursor: pointer;
}

nav {
  padding: 0.8rem 2.4rem;
  background: rgba(255, 255, 255, 0.97);
  position: fixed;
  width: 100%;
  z-index: 2;
  box-shadow: 0 2px 4px -3px rgba(51, 51, 51, 0.2);
}
nav .nav-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1050px;
  margin: 0 auto;
}
nav .nav-container #logo {
  height: 32px;
  width: 66%;
}
nav .nav-container #logo img {
  height: 100%;
}
nav .nav-container #icons {
  display: flex;
  font-size: 24px;
  width: 34%;
  justify-content: flex-end;
}
nav .nav-container #icons li {
  margin-left: calc(35% + 8px);
}
nav .nav-container #icons li a {
  position: relative;
}
nav .nav-container #icons #nav-not {
  height: 8px;
  width: 8px;
  border-radius: 50%;
  background: #ff2929;
  position: absolute;
  visibility: hidden;
  opacity: 0;
  transition: 0.6s;
  transform: translate(-4px, -1px);
}
nav .nav-container #icons i {
  transition: 0.25s;
  cursor: pointer;
}
nav .nav-container #icons i:hover {
  color: rgba(34, 34, 34, 0.65);
}

.home-container {
  max-width: 1250px;
  margin: 0 auto;
  padding-left: 2.4rem;
}
@media screen and (max-width: 600px) {
  .home-container {
    padding-left: 0.2rem;
  }
}
</style>