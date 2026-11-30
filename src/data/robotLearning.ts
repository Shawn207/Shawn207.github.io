// The "Robot Learning" section on the home page: methods I implemented and trained myself.
// Text fields can contain links written as [label](https://example.com).

export const robotLearningIntro =
  'In CMU 16-831 Introduction to Robot Learning, I implemented and trained the core imitation-learning and reinforcement-learning methods myself. They are the groundwork for the learned policies I now build for inspection and navigation.';

export const robotLearning: { label: string; text: string }[] = [
  {
    label: 'Imitation learning',
    text: 'Behavior cloning from expert demonstrations, and DAgger, which queries the expert on the states the learned policy actually visits to correct its compounding errors.',
  },
  {
    label: 'Policy gradient',
    text: 'Policy gradient with a learned value baseline and generalized advantage estimation (GAE) to trade off bias and variance.',
  },
  {
    label: 'Value-based RL',
    text: 'Deep Q-networks with experience replay and a target network, and Double DQN to reduce overestimation of Q-values.',
  },
  {
    label: 'Actor-critic and PPO',
    text: 'Actor-critic with a learned critic, and proximal policy optimization (PPO) with the clipped surrogate objective.',
  },
];
