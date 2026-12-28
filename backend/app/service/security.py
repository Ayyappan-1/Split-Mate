from pwdlib import PasswordHash
passhash=PasswordHash.recommended()

def create_hash(password):
    hash=passhash.hash("ayya123")
    return hash 