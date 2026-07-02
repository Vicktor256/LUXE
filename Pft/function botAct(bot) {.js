function botAct(bot) {
  if (kingId && bot.id !== kingId) {
    if (Math.random() < 0.6) {
      attack(kingId); // 60% chance to attack
    } else {
      obeyRule(); // 40% chance to obey
    }
  }
}
