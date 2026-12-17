/* TURN/STUN config for calls. Replace the iceServers below with our own Metered
   credentials; app.js reads window.TURN_CFG at load time. */
window.TURN_CFG = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: ['turn:openrelay.metered.ca:80', 'turn:openrelay.metered.ca:443', 'turns:openrelay.metered.ca:443'],
      username: 'openrelayproject', credential: 'openrelayproject' }
  ]
};
