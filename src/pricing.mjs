// Presentation-only helpers; the catalog remains the source of truth.
export function planDisplayOrder(plans) {
  if (plans.length < 3) return plans;
  const recommended = plans.find(plan => ['Professional', 'Pro'].includes(plan.name));
  if (!recommended) return plans;
  const anchor = plans.reduce((highest, plan) => plan.amount > highest.amount ? plan : highest);
  if (anchor === recommended) return plans;
  return [anchor, recommended, ...plans.filter(plan => plan !== anchor && plan !== recommended)];
}

export const isRecommended = plan => ['Professional', 'Pro'].includes(plan.name);

export function planPrice(plan, annual) {
  if (annual && plan.quote) return { total: null, monthly: null, daily: null };
  const total = Math.round(plan.amount * (annual ? 12 * .9 : 1) * 100) / 100;
  return {
    total,
    monthly: annual ? Math.round(total / 12 * 100) / 100 : total,
    daily: Math.round(total / (annual ? 365 : 30) * 100) / 100
  };
}
