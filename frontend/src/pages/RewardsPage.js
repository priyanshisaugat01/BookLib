import React from "react";
import Navbar from "../components/Navbar";

function RewardsPage({
  theme,
  setTheme,
  monthlyGoal,
  setMonthlyGoal,
  completedBooks = 0,
  badges = [],
}) {
  const progress = monthlyGoal > 0
    ? Math.min((completedBooks / monthlyGoal) * 100, 100)
    : 0;

  return (
    <div className={`rewards-page ${theme}`}>
      <Navbar theme={theme} setTheme={setTheme} />

      <div className="rewards-container">
        <div className="rewards-hero">
          <p className="rewards-tag">Progress & Achievements</p>
          <h1 className="rewards-title">Reading Rewards</h1>
          <p className="rewards-subtext">
            Stay motivated by tracking your monthly goal, unlocking badges,
            and making your reading journey feel magical.
          </p>
        </div>

        <div className="rewards-grid">
          <div className="reward-card goal-card">
            <h2>Monthly Goal</h2>

            <input
              type="number"
              min="1"
              value={monthlyGoal}
              onChange={(e) => setMonthlyGoal(Number(e.target.value))}
              className="goal-input"
              placeholder="Set your monthly reading goal"
            />

            <div className="progress-info">
              <span>Completed: <strong>{completedBooks}</strong> / {monthlyGoal || 0}</span>
              <span>{Math.round(progress)}%</span>
            </div>

            <div className="progress-bar-wrap">
              <div
                className="progress-bar-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            <div className="goal-message">
              {progress === 100
                ? "You’ve completed your goal — beautiful work ✨"
                : progress >= 60
                ? "You’re getting so close — keep reading 🌷"
                : "Every page counts. Your next chapter is waiting 📖"}
            </div>
          </div>

          <div className="reward-card badges-card">
            <h2>Badges</h2>

            {badges.length > 0 ? (
              <div className="badges-grid">
                {badges.map((badge, index) => (
                  <div className="badge-item" key={index}>
                    <div className="badge-icon">{badge.icon}</div>
                    <p>{badge.label}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-badge-box">
                <p>No badges yet.</p>
                <span>Finish books and reach milestones to unlock them.</span>
              </div>
            )}
          </div>
        </div>

        <div className="reading-motivation-box">
          <h3>Your Reading Magic</h3>
          <p>
            Books don’t just fill shelves — they shape your mind, your softness,
            your confidence, and your world.
          </p>
        </div>

        <p className="rewards-footer-line">
          Made with <span>❤</span> for book lovers
        </p>
        <p className="rewards-footer-line">
  Every shelf holds a story, and every story leaves a little magic behind ✦
</p>
      </div>
    </div>
  );
}

export default RewardsPage;