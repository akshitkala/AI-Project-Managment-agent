export interface InteractionMetadata {
  created_at: string;
  sentiment: number;
  status: string;
  deadline: string | null;
}

export interface HealthScore {
  score: number;
  band: "green" | "amber" | "red";
  breakdown: {
    recency: number;
    sentiment: number;
    openItems: number;
  };
}

/**
 * Calculates a 0-100 health score for a client.
 */
export function calculateHealthScore(interactions: InteractionMetadata[]): HealthScore {
  if (!interactions.length) {
    return { score: 100, band: "green", breakdown: { recency: 100, sentiment: 100, openItems: 100 } };
  }

  // 1. Recency Score (30%)
  const lastInteraction = new Date(interactions[0].created_at);
  const daysSince = Math.floor((new Date().getTime() - lastInteraction.getTime()) / (1000 * 60 * 60 * 24));
  const recencyScore = Math.max(0, 100 - daysSince * 5); // Drops to 0 after 20 days of silence

  // 2. Sentiment Score (30%)
  const avgSentiment = interactions.reduce((acc, curr) => acc + curr.sentiment, 0) / interactions.length;
  const sentimentScore = avgSentiment * 100;

  // 3. Open Items Score (40%)
  const openDeadlines = interactions.filter(i => i.deadline && i.status === 'open').length;
  const openItemsScore = Math.max(0, 100 - openDeadlines * 20); // Each open deadline drops score by 20

  // Total Weighted Score
  const totalScore = Math.round(
    (recencyScore * 0.3) + 
    (sentimentScore * 0.3) + 
    (openItemsScore * 0.4)
  );

  let band: "green" | "amber" | "red" = "green";
  if (totalScore < 40) band = "red";
  else if (totalScore < 71) band = "amber";

  return {
    score: totalScore,
    band,
    breakdown: {
      recency: Math.round(recencyScore),
      sentiment: Math.round(sentimentScore),
      openItems: Math.round(openItemsScore),
    }
  };
}
