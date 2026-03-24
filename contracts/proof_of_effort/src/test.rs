#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::Address as _, testutils::Ledger as _, Address, Env, String};
use soroban_sdk::token::Client as TokenClient;
use soroban_sdk::token::StellarAssetClient as TokenAdminClient;

fn create_token_contract<'a>(env: &Env, admin: &Address) -> (TokenClient<'a>, TokenAdminClient<'a>) {
    let contract_address = env.register_stellar_asset_contract_v2(admin.clone()).address();
    (
        TokenClient::new(env, &contract_address),
        TokenAdminClient::new(env, &contract_address),
    )
}

#[test]
fn test_rush_success_flow() {
    let env = Env::default();
    env.mock_all_auths();

    // Register contract
    let contract_id = env.register(SmartContractRush, ());
    let client = SmartContractRushClient::new(&env, &contract_id);

    let token_admin = Address::generate(&env);
    let creator = Address::generate(&env);
    let validator = Address::generate(&env);

    let (token, token_admin_client) = create_token_contract(&env, &token_admin);

    // Mint tokens to creator
    token_admin_client.mint(&creator, &1000);
    assert_eq!(token.balance(&creator), 1000);

    // Create rush with 100-ledger duration
    let desc = String::from_str(&env, "Finish the UI Rush");
    let id = client.create_rush(&creator, &desc, &validator, &500, &token.address, &100);

    assert_eq!(id, 1);
    assert_eq!(token.balance(&creator), 500);
    assert_eq!(token.balance(&contract_id), 500);

    // Submit proof
    let proof = String::from_str(&env, "rush_proof_001");
    client.submit_proof(&id, &proof);

    // Resolve rush (win)
    client.resolve_rush(&id, &true);

    // Creator (winner) should have tokens back
    assert_eq!(token.balance(&creator), 1000);
    assert_eq!(token.balance(&contract_id), 0);
    assert_eq!(token.balance(&validator), 0);
}

#[test]
fn test_rush_rejection_flow() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(SmartContractRush, ());
    let client = SmartContractRushClient::new(&env, &contract_id);

    let token_admin = Address::generate(&env);
    let creator = Address::generate(&env);
    let validator = Address::generate(&env);

    let (token, token_admin_client) = create_token_contract(&env, &token_admin);
    token_admin_client.mint(&creator, &1000);

    let desc = String::from_str(&env, "Speed Code Rust");
    let id = client.create_rush(&creator, &desc, &validator, &500, &token.address, &100);

    let proof = String::from_str(&env, "failed_attempt");
    client.submit_proof(&id, &proof);

    // Resolve rush (reject)
    client.resolve_rush(&id, &false);

    // Validator should have received the penalty
    assert_eq!(token.balance(&creator), 500);
    assert_eq!(token.balance(&contract_id), 0);
    assert_eq!(token.balance(&validator), 500);
}

#[test]
#[should_panic(expected = "Rush has expired")]
fn test_rush_expired() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(SmartContractRush, ());
    let client = SmartContractRushClient::new(&env, &contract_id);

    let token_admin = Address::generate(&env);
    let creator = Address::generate(&env);
    let validator = Address::generate(&env);

    let (token, token_admin_client) = create_token_contract(&env, &token_admin);
    token_admin_client.mint(&creator, &1000);

    // Create rush with 10-ledger duration
    let desc = String::from_str(&env, "Fastest Finger First");
    let id = client.create_rush(&creator, &desc, &validator, &500, &token.address, &10);

    // Jump time forward
    env.ledger().with_mut(|li| {
        li.timestamp += 11;
    });

    let proof = String::from_str(&env, "too_late");
    client.submit_proof(&id, &proof);
}
