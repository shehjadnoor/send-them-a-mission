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

      // a new mission starts clean: sent, no proof, no reactions yet
      allow create: if request.resource.data.keys().hasOnly(
                        ['id', 'mission', 'status', 'createdAt', 'deadline', 'proof', 'reactions'])
                    && request.resource.data.id == id
                    && request.resource.data.status == 'sent'
                    && request.resource.data.deadline == null
                    && request.resource.data.proof == ''
                    && request.resource.data.reactions.size() == 0
                    && request.resource.data.mission.keys().hasOnly(
                        ['from', 'to', 'title', 'details', 'place', 'reward',
                         'difficulty', 'minutes', 'category', 'lang', 'nonce',
                         'hearts', 'group', 'lat', 'lng', 'daily', 'level',
                         'proofType', 'avatar', 'avatarColor'])
                    && request.resource.data.mission.title is string
                    && request.resource.data.mission.title.size() <= 60
                    && request.resource.data.mission.details.size() <= 220;

      // updates can only move the game forward: the mission text, id and
      // created time never change, status follows sent -> accepted ->
      // complete/failed (or sent -> declined), proof stays small
      allow update: if request.resource.data.diff(resource.data)
                          .affectedKeys().hasOnly(['status', 'deadline', 'proof', 'reactions', 'seenAt', 'participants', 'proofText', 'note'])
                    && request.resource.data.get('proofText', '').size() <= 300
                    && request.resource.data.get('note', '').size() <= 120
                    && request.resource.data.get('participants', []).size() <= 50
                    && request.resource.data.reactions.size() <= 30
                    && request.resource.data.proof.size() <= 700000
                    && (
                      // sender reactions, any time
                      request.resource.data.status == resource.data.status
                      || (resource.data.status == 'sent'
                          && request.resource.data.status in ['accepted', 'declined', 'cancelled'])
                      || (resource.data.status == 'accepted'
                          && request.resource.data.status in ['complete', 'failed', 'pending', 'cancelled'])
                      || (resource.data.status == 'pending'
                          && request.resource.data.status in ['complete', 'accepted', 'cancelled'])
                    );
    }

    match /profiles/{code} {
      // recovery-code profile snapshot, code is the key
      allow get: if true;
      allow list, delete: if false;
      allow create, update: if request.resource.data.keys().hasOnly(['data', 'updatedAt'])
                    && request.resource.data.data is string
                    && request.resource.data.data.size() <= 400000;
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
