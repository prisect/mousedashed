// js
// github@prisect
// Harmless enemies + manual kill.
// Paste in DevTools on mousedash.net, wait 1 second, then play.
// Select hard mode BEFORE clicking the game for a valid high score.
// Commands: kill(), getPoints(), getMode(), invincible(), mortal()
 
(() => {
  const proto = Phaser.Scenes.SceneManager.prototype;
  const update = proto.update;
 
  proto.update = function (time, delta) {
    proto.update = update;
 
    const scene = this.scenes[0];
    const collider = scene.physics.world.colliders.getActive().find(c => c.collideCallback);
    const death = collider.collideCallback;
    collider.active = false;
 
    const find = fn => scene.children.list.find(fn);
    const text = find(o => typeof o.text === 'string' && o.text.startsWith('Score: '));
    const score = () => Number(text.text.slice(7));
 
    Object.assign(window, {
      kill: () => {
        const player = find(o => o.geom?.radius === 12 && o.body);
        if (!(player?.active && player?.visible))
          throw new Error('Start a run first: select a mode, click the game, then run kill().');
        const result = death.call(collider.callbackContext);
        console.log(`Run ended. Score: ${score().toFixed(1)}`);
        return result;
      },
      getPoints: score,
      getMode: () => document.querySelector('input[name="difficulty"]:checked')?.value ?? null,
      invincible: () => {
        collider.active = false;
        return 'Enemies cannot kill.';
      },
      mortal: () => {
        collider.active = true;
        return 'Enemies can kill again.';
      },
    });
 
    console.log('Enemies are harmless now. Type kill() to end the run.');
    return update.call(this, time, delta);
  };
})();
