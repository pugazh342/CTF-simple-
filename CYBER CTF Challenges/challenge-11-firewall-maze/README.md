# Challenge 11: Firewall Maze

## Description
You are a data packet trying to reach the server. But firewalls block certain ports and protocols. Can you find a safe path?

## Objective
Navigate from start (green) to server (blue) using only allowed firewall rules.

## Hints
- Only these are allowed:
  - TCP:80 (HTTP)
  - UDP:53 (DNS)
  - ICMP (ping)
- Avoid cells marked with blocked ports (e.g., TCP:22, TCP:443)
- Use the rules modal to check firewall policy

## Flag
`CTF{f1r3w4ll_byp4ss_101}`

## Controls
- Arrow keys to move
- "Reset" to restart
- "Show Rules" to view firewall ACL

## Concepts
- Firewall rules (ACLs)
- Port filtering
- Protocol filtering
- Network security policies
- Default deny principle

## Educational Notes
- Firewalls drop packets based on rules.
- Misconfigurations can create bypass paths.
- Always follow "default deny" in security.
- This simulates real network segmentation challenges.