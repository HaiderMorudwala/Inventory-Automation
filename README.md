# Inventory-Automation

Autonomous Warehouse Digital TwinA real-time
Browser-based simulation of an automated micro-fulfillment center. This project demonstrates the integration of asynchronous pathfinding, dynamic state management, and data visualization in a warehouse environment.

Key FeaturesDynamic
Heatmap Visualization: Shelves automatically transition through color states (Green $\rightarrow$ Yellow $\rightarrow$ Red) based on inventory density, simulating load balancing.
Asynchronous Robotics Logic: Uses JavaScript async/await to handle non-blocking robot movement and task sequencing.
Real-time Inventory Mapping: Features a coordinate-aware grid that tracks SKU placement, item quantities, and storage locations.
Automated SKU Generation: Implements a naming convention logic (NAME-ID) to ensure unique identification for every stocked item.
Interactive UI: Side-by-side dashboard allowing users to build shelves, stock items, and retrieve products via a searchable inventory table.

Tech StackFrontend
HTML5, CSS3 (Flexbox & Grid)
Logic: JavaScript (ES6+)
State Management: Local JSON-based objects for shelf and inventory tracking.

How It Works (Step-by-Step)Grid Initialization: Upon loading, a $20 \times 40$ coordinate system is injected into the DOM. Each cell is assigned a unique ID based on its $(r, c)$ position.Stocking Routine: When a user enters an item, the system generates a unique SKU and triggers an asynchronous "mission."Robot Navigation: The robot calculates steps toward the target. In each step, the render() function repaints the grid to show movement without leaving a "trail."Heatmap Logic: The UI monitors the shelfData object. When a shelf's quantity changes, the CSS classes are dynamically toggled to reflect the new color state.

Future EnhancementsA Pathfinding
Implementing obstacle avoidance so the robot weaves through aisles.Battery Management: Adding a "Charge Station" where the robot must return after $X$ moves.Multi-Robot Support: Simulating multiple bots to test collision avoidance.
