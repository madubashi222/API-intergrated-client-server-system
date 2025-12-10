const express = require('express');
const passport = require('passport');
const router = express.Router();

// start oauth
router.get('/github', passport.authenticate('github', { scope: [ 'user:email' ] }));

// callback
router.get('/github/callback',
  passport.authenticate('github', { failureRedirect: '/?auth=failed' }),
  (req, res) => {
    // successful auth - redirect to client
    res.redirect('/?auth=success');
  }
);

router.get('/logout', (req, res) => {
  req.logout(() => {
    res.redirect('/');
  });
});

module.exports = router;
