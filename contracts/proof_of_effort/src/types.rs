use soroban_sdk::{contracttype, contractevent, Address, String};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum RushStatus {
    Open,      // Rush is created, tokens locked
    Submitted, // Proof has been submitted
    Won,       // Proof is valid, tokens rewarded
    Expired,   // Deadline passed, no winner
    Rejected,  // Proof is invalid, tokens slashed
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct Rush {
    pub creator: Address,
    pub description: String,
    pub validator: Address,
    pub reward_amount: i128,
    pub token: Address,
    pub status: RushStatus,
    pub deadline: u64, // Ledger timestamp when the rush expires
}

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Rush(u32),   // Maps ID to Rush
    Counter,     // Stores the next ID
}

#[contractevent]
#[derive(Clone, Debug)]
pub struct RushCreated {
    pub id: u32,
    pub creator: Address,
    pub deadline: u64,
}

#[contractevent]
#[derive(Clone, Debug)]
pub struct RushSubmitted {
    pub id: u32,
    pub proof: String,
}

#[contractevent]
#[derive(Clone, Debug)]
pub struct RushWon {
    pub id: u32,
    pub winner: Address,
}
