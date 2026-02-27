/**
 * ============================================
 * FINE-TUNING BASICS
 * ============================================
 * 
 * This file covers:
 * - When to fine-tune vs not
 * - LoRA / PEFT (high level)
 * - Risks & cost
 * - Conceptual understanding for SDE-1
 */

class FineTuningBasics {
  static whenToFineTune() {
    return {
      yes: [
        'Need specific output format consistently',
        'Want to reduce prompt tokens (cost optimization)',
        'Need domain-specific behavior',
        'Have large dataset of examples',
        'Format/style doesn\'t change often'
      ],
      no: [
        'Can solve with prompt engineering',
        'Can solve with RAG',
        'Limited training data',
        'Requirements change frequently',
        'Budget constraints'
      ]
    };
  }

  static lora() {
    return {
      definition: 'Low-Rank Adaptation - efficient fine-tuning method',
      benefit: 'Trains only small adapter, not full model',
      cost: 'Much cheaper than full fine-tuning',
      useCase: 'When you need fine-tuning but want efficiency'
    };
  }

  static risks() {
    return {
      cost: 'Training can be expensive',
      time: 'Takes time to train and iterate',
      overfitting: 'Model may overfit to training data',
      updates: 'Hard to update once trained',
      dataQuality: 'Requires high-quality training data'
    };
  }
}

export { FineTuningBasics };
