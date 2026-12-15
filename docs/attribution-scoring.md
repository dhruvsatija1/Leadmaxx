# Attribution and lead scoring

## Current observed revenue measure
For a channel, observed ROAS = recorded won revenue / marketing spend. CPL = spend / leads. Qualified rate = qualified leads / leads. This is descriptive campaign reporting, not causal attribution.

## Attribution limitations
First-touch, last-touch and multi-touch allocation are not implemented. They require ordered touchpoint records linked through resolved people/accounts to CRM opportunities. Do not interpret channel-level revenue totals as proof that a channel caused the deal.

## Lead score
The dashboard contains illustrative sample scores and explanations. CSV-imported records receive a deterministic profile heuristic based on available title and company fields. This is not a trained model or validated probability of conversion.

## Budget scenarios
The planner estimates incremental leads from historical sample CPL and applies a diminishing-returns factor of 1 + (additional budget / (2.2 × historical channel spend)). Estimated deals use observed sample win rate, and revenue uses sample average won deal value. These assumptions are simplistic and directional only.