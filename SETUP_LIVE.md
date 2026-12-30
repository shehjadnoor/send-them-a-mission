# Turn on real live sync (5 minutes, free)

Without this, the site runs in **demo live mode**: sender and receiver sync
live across tabs on the same device, which is great for testing but not for
sending to a friend's phone.

For real two-phone live sync:

1. Go to https://console.firebase.google.com and create a project (free Spark plan).
2. **Build → Firestore Database → Create database** (production mode, any region).
3. **Project settings → Your apps → Web (`</>`)** — register an app, copy the
   `firebaseConfig` values into `js/firebase-config.js`.
4. In **Firestore → Rules**, paste these rules and publish:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    match /missions/{id} {
      // one mission by its unguessable link id, never a list of all missions
      allow get: if true;
      allow list, delete: if false;

      function changed() {
        return request.resource.data.diff(resource.data).affectedKeys();
      }
      function only(keys) {
        return changed().hasOnly(keys);
      }
      // sender-only moves must carry the key matching the stored hash,
      // and the hash must survive the move: deleting it on reject
      // would open approve/cancel to anyone with the link
      function senderOk() {
        return request.resource.data.get('senderHash', '') is string
          && request.resource.data.get('senderHash', '').size() == 64
          && 'senderHash' in resource.data
          && hashing.sha256(request.resource.data.get('senderKey', '')).toHexString().lower()
               == resource.data.senderHash.lower();
      }
      // a clock can be set from the mission length, never stretched past it
      function deadlineOk() {
        return request.resource.data.deadline is int
          && request.resource.data.deadline > 0
          && request.resource.data.deadline
               <= request.time.toMillis()
                    + resource.data.mission.minutes * 60000 + 300000;
      }

      // a new mission starts clean: sent, no proof, no reactions yet
      allow create: if request.resource.data.keys().hasOnly(
                        ['id', 'mission', 'status', 'createdAt', 'deadline', 'proof', 'reactions', 'senderHash', 'senderPub'])
                    && request.resource.data.id == id
                    && request.resource.data.status == 'sent'
                    && request.resource.data.deadline == null
                    && request.resource.data.proof == ''
                    && request.resource.data.reactions.size() == 0
                    && request.resource.data.senderHash is string
                    && request.resource.data.senderHash.size() == 64
                    // proof encryption key is not optional: without it
                    // a mission made through the api collects plain proof
                    && request.resource.data.senderPub is string
                    && request.resource.data.senderPub.size() >= 50
                    && request.resource.data.senderPub.size() <= 500
                    && request.resource.data.createdAt is int
                    && request.resource.data.reactions is list
                    && request.resource.data.mission.keys().hasOnly(
                        ['from', 'to', 'title', 'details', 'place', 'reward',
                         'difficulty', 'minutes', 'category', 'lang', 'nonce',
                         'hearts', 'group', 'lat', 'lng', 'daily', 'level',
                         'proofType', 'avatar', 'avatarColor', 'punish'])
                    && request.resource.data.mission.title is string
                    && request.resource.data.mission.title.size() <= 60
                    && request.resource.data.mission.details is string
                    && request.resource.data.mission.details.size() <= 220
                    && request.resource.data.mission.from is string
                    && request.resource.data.mission.from.size() <= 24
                    && request.resource.data.mission.to is string
                    && request.resource.data.mission.to.size() <= 24
                    && request.resource.data.mission.place is string
                    && request.resource.data.mission.place.size() <= 48
                    && request.resource.data.mission.reward is string
                    && request.resource.data.mission.reward.size() <= 48
                    && request.resource.data.mission.punish is string
                    && request.resource.data.mission.punish.size() <= 80
                    && request.resource.data.mission.avatar is string
                    && request.resource.data.mission.avatar.size() <= 8
                    && request.resource.data.mission.category
                         in ['friend', 'partner', 'family', 'team']
                    && request.resource.data.mission.lang in ['en', 'bn']
                    && request.resource.data.mission.nonce is string
                    && request.resource.data.mission.nonce.size() <= 12
                    && request.resource.data.mission.daily is string
                    && request.resource.data.mission.daily.size() <= 10
                    && request.resource.data.mission.avatarColor is string
                    && request.resource.data.mission.avatarColor.size() <= 7
                    && request.resource.data.mission.hearts >= 1
                    && request.resource.data.mission.hearts <= 3
                    && request.resource.data.mission.level >= 1
                    && request.resource.data.mission.level <= 9
                    && request.resource.data.mission.group is bool
                    && (request.resource.data.mission.lat == null
                        || (request.resource.data.mission.lat is number
                            && request.resource.data.mission.lat >= -90
                            && request.resource.data.mission.lat <= 90))
                    && (request.resource.data.mission.lng == null
                        || (request.resource.data.mission.lng is number
                            && request.resource.data.mission.lng >= -180
                            && request.resource.data.mission.lng <= 180))
                    && request.resource.data.mission.minutes >= 5
                    && request.resource.data.mission.minutes <= 10080
                    && request.resource.data.mission.difficulty >= 1
                    && request.resource.data.mission.difficulty <= 5
                    && request.resource.data.mission.proofType
                         in ['none', 'photo', 'text', 'either'];

      // every update is one named move with only its own fields, so a
      // receiver cannot jump straight to complete, swap the sender hash,
      // stretch the clock, or rewrite proof outside the pending step
      allow update: if request.resource.data.get('proofText', '') is string
                    && request.resource.data.get('proofText', '').size() <= 300
                    && request.resource.data.get('note', '') is string
                    && request.resource.data.get('note', '').size() <= 120
                    && request.resource.data.get('participants', []) is list
                    && request.resource.data.get('participants', []).size() <= 50
                    && request.resource.data.reactions is list
                    && request.resource.data.reactions.size() <= 30
                    && request.resource.data.proof is string
                    && request.resource.data.proof.size() <= 950000
                    && (
                      // one reaction appended, nothing else touched
                      (only(['reactions'])
                        && request.resource.data.reactions.size()
                             <= resource.data.reactions.size() + 1)
                      // first open stamp
                      || (only(['seenAt']) && resource.data.status == 'sent'
                          && !('seenAt' in resource.data))
                      // group join / finish mark
                      || (only(['participants'])
                          && request.resource.data.participants.size()
                               <= resource.data.get('participants', []).size() + 1)
                      // punishment accepted note, after a fail or decline
                      || (only(['note'])
                          && (resource.data.status in ['failed', 'declined']
                              || (resource.data.status == 'sent'
                                  && request.time.toMillis()
                                       > resource.data.createdAt + 86400000))
                          && request.resource.data.note == 'punishment accepted')
                      // resubmit proof while waiting for the sender
                      || (only(['proof', 'proofText'])
                          && resource.data.status == 'pending'
                          && request.resource.data.status == 'pending')
                      // receiver moves
                      || (only(['status', 'deadline'])
                          && resource.data.status == 'sent'
                          && request.resource.data.status == 'accepted'
                          && request.time.toMillis()
                               <= resource.data.createdAt + 86400000 + 300000
                          && deadlineOk())
                      || (only(['status', 'proof', 'proofText'])
                          && resource.data.status == 'sent'
                          && request.resource.data.status == 'declined'
                          && request.resource.data.proof == '')
                      || (only(['status', 'proof', 'proofText'])
                          && resource.data.status == 'accepted'
                          && request.resource.data.status == 'pending'
                          && request.time.toMillis()
                               <= resource.data.deadline + 300000)
                      || (only(['status', 'proof', 'proofText'])
                          && resource.data.status == 'accepted'
                          && request.resource.data.status == 'failed')
                      // no-proof missions finish on trust, as designed
                      || (only(['status', 'proof', 'proofText'])
                          && resource.data.status == 'accepted'
                          && request.resource.data.status == 'complete'
                          && resource.data.mission.get('proofType', 'either') == 'none'
                          && request.resource.data.proof == '')
                      // sender moves: key checked, hash rotates with it
                      || (only(['status', 'proof', 'proofText', 'senderKey', 'senderHash'])
                          && resource.data.status == 'pending'
                          && request.resource.data.status == 'complete'
                          && request.resource.data.proof == ''
                          && request.resource.data.proofText == ''
                          && senderOk())
                      || (only(['status', 'note', 'deadline', 'senderKey', 'senderHash'])
                          && resource.data.status == 'pending'
                          && request.resource.data.status == 'accepted'
                          && deadlineOk()
                          && senderOk())
                      || (only(['status', 'proof', 'proofText', 'senderKey', 'senderHash'])
                          && resource.data.status in ['sent', 'accepted', 'pending']
                          && request.resource.data.status == 'cancelled'
                          && senderOk())
                    );
    }

    match /profiles/{code} {
      // recovery-code profile snapshot, code is the key
      allow get: if true;
      allow list, delete: if false;
      allow create, update: if code.size() >= 8 && code.size() <= 12
                    && request.resource.data.keys().hasOnly(['data', 'updatedAt'])
                    && request.resource.data.data is string
                    && request.resource.data.data.size() <= 400000
                    && request.resource.data.updatedAt is int;
    }

    match /counters/global {
      allow get: if true;
      allow list, delete: if false;
      // first count ever: one field, starting at 1
      allow create: if request.resource.data.keys().size() == 1
                    && (request.resource.data.get('sent', 0) == 1
                        || request.resource.data.get('completed', 0) == 1
                        || request.resource.data.get('opened', 0) == 1
                        || request.resource.data.get('accepted', 0) == 1);
      // after that a counter can only go up by exactly 1 at a time,
      // so nobody can fake the user count with one write
      allow update: if request.resource.data.diff(resource.data)
                          .affectedKeys().size() == 1
                    && (
                      request.resource.data.get('sent', 0)
                        == resource.data.get('sent', 0) + 1
                      || request.resource.data.get('completed', 0)
                        == resource.data.get('completed', 0) + 1
                      || request.resource.data.get('opened', 0)
                        == resource.data.get('opened', 0) + 1
                      || request.resource.data.get('accepted', 0)
                        == resource.data.get('accepted', 0) + 1
                    );
    }
  }
}
```

5. Re-upload the site. The badge in the tracking panel switches from
   "Demo live" to "Live".

Notes:
- The Firebase web config is public by design; the rules above are the security.
- Mission IDs are long and random; only people with the link can find one,
  and the rules stop anyone listing missions, rewriting a mission, jumping
  its status backwards, or inflating the counters.
- Proof photos are compressed in the browser before upload (rules cap them too).
- Free tier is plenty for a viral start (50k reads/day); upgrade only if it explodes.
