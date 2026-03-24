#![no_std]

pub mod types;

use soroban_sdk::{contract, contractimpl, Address, Env, String, token};
use types::{Rush, RushStatus, DataKey, RushCreated, RushSubmitted, RushWon};

#[contract]
pub struct SmartContractRush;

#[contractimpl]
impl SmartContractRush {
    /// Creates a new rush challenge with a deadline and locked tokens.
    pub fn create_rush(
        env: Env,
        creator: Address,
        description: String,
        validator: Address,
        reward_amount: i128,
        token: Address,
        duration_ledger: u64, // Duration in number of ledgers/seconds (depending on timestamp)
    ) -> u32 {
        creator.require_auth();

        if reward_amount <= 0 {
            panic!("Reward amount must be positive");
        }

        let current_time = env.ledger().timestamp();
        let deadline = current_time + duration_ledger;

        // Transfer tokens from creator to contract
        let token_client = token::Client::new(&env, &token);
        token_client.transfer(&creator, &env.current_contract_address(), &reward_amount);

        // Get and increment ID
        let mut id = env.storage().instance().get(&DataKey::Counter).unwrap_or(0u32);
        id += 1;
        env.storage().instance().set(&DataKey::Counter, &id);

        // Store the rush
        let rush = Rush {
            creator: creator.clone(),
            description: description.clone(),
            validator: validator.clone(),
            reward_amount,
            token: token.clone(),
            status: RushStatus::Open,
            deadline,
        };

        env.storage().persistent().set(&DataKey::Rush(id), &rush);

        // Emit an event
        env.events().publish_event(&RushCreated { id, creator: creator.clone(), deadline });

        id
    }

    /// Allows a participant (for now the creator or anyone) to submit a proof.
    pub fn submit_proof(env: Env, id: u32, proof: String) {
        let mut rush: Rush = env.storage().persistent().get(&DataKey::Rush(id)).expect("Rush not found");
        
        // In a "Rush", anyone could potentially submit, but here we'll keep the creator requirement for now
        // or allow anyone if the goal is a competition. Let's keep it flexible.
        rush.creator.require_auth();

        if rush.status != RushStatus::Open {
            panic!("Rush is not open");
        }

        if env.ledger().timestamp() > rush.deadline {
            rush.status = RushStatus::Expired;
            env.storage().persistent().set(&DataKey::Rush(id), &rush);
            panic!("Rush has expired");
        }

        rush.status = RushStatus::Submitted;
        env.storage().persistent().set(&DataKey::Rush(id), &rush);

        // Emit submission event
        env.events().publish_event(&RushSubmitted { id, proof: proof.clone() });
    }

    /// Called by the validator to approve the "Winner" of the rush.
    pub fn resolve_rush(env: Env, id: u32, is_approved: bool) {
        let mut rush: Rush = env.storage().persistent().get(&DataKey::Rush(id)).expect("Rush not found");
        
        rush.validator.require_auth();

        if rush.status != RushStatus::Submitted {
            panic!("No proof submitted for this rush yet");
        }

        let token_client = token::Client::new(&env, &rush.token);

        if is_approved {
            rush.status = RushStatus::Won;
            // Send tokens to the winner (the one who submitted the proof)
            // For now, we assume creator is the winner (simpler flow)
            token_client.transfer(
                &env.current_contract_address(),
                &rush.creator,
                &rush.reward_amount,
            );
            
            env.events().publish_event(&RushWon { id, winner: rush.creator.clone() });
        } else {
            rush.status = RushStatus::Rejected;
            // Send tokens to validator as penalty
            token_client.transfer(
                &env.current_contract_address(),
                &rush.validator,
                &rush.reward_amount,
            );
        }

        env.storage().persistent().set(&DataKey::Rush(id), &rush);
    }
}

mod test;
