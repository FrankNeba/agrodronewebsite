#!/usr/bin/env bash
# Downloads all photos used by the site into the images/ folder.
# Run this from the project root: bash download-images.sh
# Requires curl and an internet connection.

set -e
mkdir -p images
cd images

echo "Downloading field & drone photography (Unsplash, free license)..."
curl -L -o field-aerial-south-africa.jpg "https://images.unsplash.com/photo-1680866781490-9c6fac855080?fm=jpg&q=80&w=1600&auto=format&fit=crop"
curl -L -o drone-scanning-field.jpg      "https://images.unsplash.com/photo-1657093114835-031e7cf9520c?fm=jpg&q=80&w=1200&auto=format&fit=crop"
curl -L -o drone-closeup.jpg             "https://images.unsplash.com/photo-1506947411487-a56738267384?fm=jpg&q=80&w=1200&auto=format&fit=crop"
curl -L -o field-rows-aerial.jpg         "https://images.unsplash.com/photo-1637049325344-e454c4e017c6?fm=jpg&q=80&w=1600&auto=format&fit=crop"

echo "Downloading team portraits (randomuser.me, free for placeholder use)..."
curl -L -o team-1-amara-nwosu.jpg     "https://randomuser.me/api/portraits/women/65.jpg"
curl -L -o team-2-daniel-osei.jpg     "https://randomuser.me/api/portraits/men/32.jpg"
curl -L -o team-3-priya-ramesh.jpg    "https://randomuser.me/api/portraits/women/44.jpg"
curl -L -o team-4-thabo-mokoena.jpg   "https://randomuser.me/api/portraits/men/76.jpg"
curl -L -o team-5-lucia-fernandes.jpg "https://randomuser.me/api/portraits/women/21.jpg"
curl -L -o team-6-kwame-boateng.jpg   "https://randomuser.me/api/portraits/men/54.jpg"

cd ..
echo "Done. All images are now in the images/ folder."
