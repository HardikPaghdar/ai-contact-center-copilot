export const config = {
  "title": "AI Contact Center Copilot",
  "subtitle": "Agent-assist workspace for customer service teams",
  "domain": "Contact Center",
  "accent": "#2563eb",
  "secondary": "#06b6d4",
  "entity": "case",
  "features": [
    "Live-style customer request queue",
    "Knowledge-grounded response suggestions",
    "Escalation with full conversation context",
    "Disposition and audit trail"
  ],
  "records": [
    {
      "id": "CC-1041",
      "customer": "Maya Thompson",
      "subject": "Duplicate payment inquiry",
      "channel": "Voice",
      "priority": "High",
      "status": "new",
      "detail": "Customer reports two charges for the same subscription invoice.",
      "knowledge": "Check settlement status and billing history. Never issue a refund without an authorized reviewer.",
      "intent": "Billing",
      "confidence": 0.93
    },
    {
      "id": "CC-1042",
      "customer": "Daniel Ross",
      "subject": "Delayed shipment ETA",
      "channel": "Chat",
      "priority": "Medium",
      "status": "new",
      "detail": "Customer wants the latest tracking update for an overdue parcel.",
      "knowledge": "Confirm delivery status with the order system before providing an ETA.",
      "intent": "Delivery",
      "confidence": 0.88
    },
    {
      "id": "CC-1043",
      "customer": "Amira Patel",
      "subject": "Account sign-in issue",
      "channel": "Email",
      "priority": "Low",
      "status": "new",
      "detail": "Password reset email has not arrived.",
      "knowledge": "Use verified account recovery. Never ask for passwords or OTP codes.",
      "intent": "Account",
      "confidence": 0.91
    }
  ],
  "steps": [
    "Ingest customer request",
    "Classify intent and risk",
    "Retrieve approved knowledge",
    "Suggest response or escalate",
    "Record outcome + audit"
  ],
  "outcome": "Support teams review suggestions before sending sensitive responses.",
  "metrics": [
    "Open customer cases",
    "Cases triaged",
    "Human escalations",
    "Resolved cases"
  ],
  "slug": "ai-contact-center-copilot",
  "actions": [
    {
      "key": "triage",
      "label": "Triage with AI"
    },
    {
      "key": "draft",
      "label": "Draft reply"
    },
    {
      "key": "escalate",
      "label": "Escalate"
    },
    {
      "key": "resolve",
      "label": "Resolve"
    }
  ]
};
function apply(record,action){
 const allowed={triage:['new'],draft:['triaged'],escalate:['triaged','drafted'],resolve:['drafted','escalated']};
 if(!allowed[action]?.includes(record.status))throw new Error(`Cannot ${action} a ${record.status} case`);
 if(action==='triage'){record.status='triaged';record.note=`Intent: ${record.intent}. Confidence: ${Math.round(record.confidence*100)}%. Operator review required.`;}
 if(action==='draft'){record.status='drafted';record.suggestion=record.intent==='Billing'?'I understand the duplicate charge concern. I will verify transaction history and ask our billing team to review before any refund.':record.intent==='Delivery'?'I can check your order tracking and provide an updated status once verified.':'Please use the verified account recovery process; never share passwords or one-time codes.';record.note='Draft prepared, not sent.';}
 if(action==='escalate'){record.status='escalated';record.note='Routed for human review with customer context; no financial action executed.';}
 if(action==='resolve'){if(record.intent==='Billing' && record.status!=='escalated')throw new Error('Billing cases require human escalation before resolution');record.status='resolved';record.note='Demo case marked resolved by operator. No customer contact occurred.';}
 return record.note;
}
config.apply=apply;
