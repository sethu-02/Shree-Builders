
def generate_floor_plan(
    plot_width,
    plot_length,
    bedrooms,
    bathrooms,
    pooja_room=True,
    staircase=False,
    parking=False,
    extra_toilets=0,
    dining_room=False,
    utility_area=False
):

    # 1. Define mandatory rooms
    rooms = [
        {"name": "Living Room", "width": 12, "length": 14},
        {"name": "Kitchen", "width": 10, "length": 10},
    ]

    # 2. Add optional rooms
    if pooja_room:
        rooms.append({
            "name": "Pooja Room",
            "width": 5,
            "length": 5
        })

    if dining_room:
        rooms.append({
            "name": "Dining Room",
            "width": 10,
            "length": 10
        })

    if staircase:
        rooms.append({
            "name": "Staircase",
            "width": 6,
            "length": 10
        })

    if parking:
        rooms.append({
            "name": "Car Parking",
            "width": 10,
            "length": 16
        })

    if utility_area:
        rooms.append({
            "name": "Utility Area",
            "width": 6,
            "length": 8
        })

    # 3. Add bedrooms
    for i in range(bedrooms):
        rooms.append({
            "name": f"Bedroom {i + 1}",
            "width": 10,
            "length": 12
        })

    # 4. Add bathrooms
    for i in range(bathrooms):
        rooms.append({
            "name": f"Bathroom {i + 1}",
            "width": 5,
            "length": 8
        })

    # 5. Add extra toilets
    for i in range(extra_toilets):
        rooms.append({
            "name": f"Extra Toilet {i + 1}",
            "width": 5,
            "length": 8
        })

    # 6. Check total area
    total_area = plot_width * plot_length
    used_area = sum(
        room["width"] * room["length"]
        for room in rooms
    )

    if used_area > total_area:
        return {"error": "Rooms require more area than the plot provides."}

    # 7. Assign room coordinates
    x = 0
    y = 0
    row_height = 0

    for room in rooms:

        if x + room["width"] > plot_width:
            x = 0
            y += row_height
            row_height = 0

        if y + room["length"] > plot_length:
            return {"error": "Rooms cannot fit inside the plot boundaries."}

        room["x"] = x
        room["y"] = y
        room["area"] = room["width"] * room["length"]

        x += room["width"]
        row_height = max(row_height, room["length"])

    # 8. Return the generated floor plan
    return {
        "plot_width": plot_width,
        "plot_length": plot_length,
        "total_area": total_area,
        "used_area": used_area,
        "remaining_area": total_area - used_area,
        "rooms": rooms
    }


