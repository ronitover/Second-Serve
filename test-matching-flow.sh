#!/bin/bash

echo "🧪 Testing NGO Matching with Distance & Expiry Logic"
echo "====================================================="
echo ""

# Step 1: Create a donation
echo "📝 Step 1: Creating donation..."
RANDOM_NUM=$RANDOM
TEST_EMAIL="test_matching_$RANDOM_NUM@restaurant.com"
TEST_PHONE="98765$RANDOM_NUM"
TEST_PHONE=${TEST_PHONE:0:10}

REGISTER_RESPONSE=$(curl -s -X POST http://localhost:5001/api/donor/register \
  -H "Content-Type: application/json" \
  -d "{
    \"name\": \"Test Restaurant $RANDOM_NUM\",
    \"phno\": \"$TEST_PHONE\",
    \"email\": \"$TEST_EMAIL\",
    \"pass\": \"password123\",
    \"add\": \"123 Food Street\",
    \"closeat\": \"22:00:00\"
  }")

JWT_TOKEN=$(echo "$REGISTER_RESPONSE" | python3 -c "import sys, json; print(json.load(sys.stdin).get('token', ''))" 2>/dev/null)

if [ -z "$JWT_TOKEN" ]; then
  echo "❌ Failed to register donor"
  exit 1
fi

echo "✅ Donor registered"

# Create donation with current time
CURRENT_HOUR=$(date +%H)
CURRENT_MIN=$(date +%M)
CURRENT_TIME="$CURRENT_HOUR:$CURRENT_MIN"

DONATION_RESPONSE=$(curl -s -X POST http://localhost:5001/api/donation/create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $JWT_TOKEN" \
  -d "{
    \"foodName\": \"Test Biryani\",
    \"dietaryType\": \"Veg\",
    \"timeCooked\": \"$CURRENT_TIME\",
    \"expiryWindow\": \"4 Hours\",
    \"quantity\": \"50\",
    \"storage\": \"cold\",
    \"allergens\": [\"None\"],
    \"pickupAddress\": \"Manipal, Karnataka, India\"
  }")

echo "Donation created:"
echo "$DONATION_RESPONSE" | python3 -m json.tool 2>/dev/null | head -20
echo ""

DONATION_ID=$(echo "$DONATION_RESPONSE" | python3 -c "import sys, json; data = json.load(sys.stdin).get('data', []); print(data[0].get('id', '') if isinstance(data, list) and len(data) > 0 else '')" 2>/dev/null)

if [ -z "$DONATION_ID" ]; then
  echo "❌ Failed to create donation"
  exit 1
fi

echo "✅ Donation ID: $DONATION_ID"
echo ""

# Step 2: Find nearby NGOs
echo "📍 Step 2: Finding nearby NGOs with distance calculation..."
MATCHING_RESPONSE=$(curl -s -X GET "http://localhost:5001/api/matching/nearby-ngos/$DONATION_ID")

echo "Matching results:"
echo "$MATCHING_RESPONSE" | python3 -m json.tool 2>/dev/null
echo ""

# Step 3: Check expiry info
EXPIRY_INFO=$(echo "$MATCHING_RESPONSE" | python3 -c "
import sys, json
data = json.load(sys.stdin)
if data.get('success'):
    expiry = data['data']['expiryInfo']
    print(f'⏰ Expiry Info:')
    print(f'   Cooked at: {expiry.get(\"cookedTime\", \"N/A\")}')
    print(f'   Expires at: {expiry.get(\"expiryTime\", \"N/A\")}')
    print(f'   Remaining: {expiry.get(\"remainingHours\", 0)}h {expiry.get(\"remainingMins\", 0)}m')
    print(f'   Urgency: {expiry.get(\"urgencyLevel\", \"N/A\")}')
    print(f'   Status: {\"EXPIRED\" if expiry.get(\"isExpired\") else \"ACTIVE\"}')
" 2>/dev/null)

echo "$EXPIRY_INFO"
echo ""

# Step 4: Check matched NGOs
MATCHED_COUNT=$(echo "$MATCHING_RESPONSE" | python3 -c "import sys, json; print(json.load(sys.stdin).get('data', {}).get('matchedCount', 0))" 2>/dev/null)

echo "📊 Results:"
echo "   Matched NGOs: $MATCHED_COUNT"

if [ "$MATCHED_COUNT" -gt "0" ]; then
  echo ""
  echo "   NGO Details:"
  echo "$MATCHING_RESPONSE" | python3 -c "
import sys, json
data = json.load(sys.stdin)
if data.get('success'):
    ngos = data['data'].get('matchedNgos', [])
    for i, ngo in enumerate(ngos[:3], 1):
        print(f'   {i}. {ngo.get(\"ngo_name\", \"N/A\")}')
        if ngo.get('distance'):
            print(f'      Distance: {ngo[\"distance\"].get(\"distanceKm\", \"N/A\")} km')
            print(f'      Travel time: {ngo[\"distance\"].get(\"durationText\", \"N/A\")}')
        print(f'      Address: {ngo.get(\"address\", \"N/A\")}')
        print()
" 2>/dev/null
fi

echo ""
echo "🎉 Matching test complete!"
echo "====================================================="
