import os
import sys
import django
import datetime
from django.utils import timezone

# Set up Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'woodly.settings')
django.setup()

from django.contrib.auth import get_user_model
from services.models import ServiceCategory, Service, FurnitureCatalog, InspirationPost
from users.models import CarpenterProfile
from bookings.models import Booking, Review, BookingTimelineStep

User = get_user_model()

def seed_database():
    print("\n" + "="*70)
    print("SEEDING WOODLY DATABASE WITH DEMO DATA")
    print("="*70)

    # 1. Create default admin / superuser if not exists
    print("\n1. Seeding Users...")
    admin_user, created = User.objects.get_or_create(
        username='admin',
        defaults={
            'email': 'admin@woodly.com',
            'first_name': 'Woodly',
            'last_name': 'Admin',
            'role': 'admin',
            'is_staff': True,
            'is_superuser': True,
            'is_verified': True
        }
    )
    if created:
        admin_user.set_password('admin123')
        admin_user.save()
        print("   - Superuser 'admin' created (password: admin123)")
    else:
        print("   - Superuser 'admin' already exists")

    # 2. Create customer users
    customer_user, created = User.objects.get_or_create(
        username='laxmi_customer',
        defaults={
            'email': 'laxmivadla047@gmail.com',
            'first_name': 'Laxmi',
            'last_name': 'Vadla',
            'role': 'customer',
            'phone': '+919876543210',
            'address': 'Hitech City, Hyderabad, India',
            'is_verified': True,
            'loyalty_points': 1450,
            'referral_code': 'WD-LAXMI-78AB'
        }
    )
    if created:
        customer_user.set_password('customer123')
        customer_user.save()
        print("   - Customer user 'laxmi_customer' created (password: customer123)")

    # 3. Create Carpenter users and profiles
    carpenter1, created = User.objects.get_or_create(
        username='david_carpenter',
        defaults={
            'email': 'david.brown@example.com',
            'first_name': 'David',
            'last_name': 'Brown',
            'role': 'carpenter',
            'phone': '+918765432109',
            'address': 'Madhapur, Hyderabad',
            'is_verified': True
        }
    )
    if created:
        carpenter1.set_password('carpenter123')
        carpenter1.save()
        
        profile1, _ = CarpenterProfile.objects.get_or_create(
            user=carpenter1,
            defaults={
                'bio': 'Expert in bespoke solid wood furnishings and modern kitchen cabinets with 8+ years of experience.',
                'skills': 'Solid Wood, Veneer Polish, Modular Kitchens, Cabinet Assembly',
                'experience_years': 8,
                'hourly_rate': 650.00,
                'service_area': 'Madhapur, Jubilee Hills, Gachibowli',
                'rating': 4.85,
                'total_reviews': 32,
                'total_earnings': 78400.00
            }
        )
        print("   - Carpenter 'david_carpenter' and profile created")

    carpenter2, created = User.objects.get_or_create(
        username='mike_carpenter',
        defaults={
            'email': 'mike.johnson@example.com',
            'first_name': 'Mike',
            'last_name': 'Johnson',
            'role': 'carpenter',
            'phone': '+917654321098',
            'address': 'Secunderabad, Hyderabad',
            'is_verified': True
        }
    )
    if created:
        carpenter2.set_password('carpenter123')
        carpenter2.save()
        
        profile2, _ = CarpenterProfile.objects.get_or_create(
            user=carpenter2,
            defaults={
                'bio': 'Specialist in outdoor wooden structures, deck chairs, door installation, and restoration work.',
                'skills': 'Deck Restoration, Doors, Outdoor Furniture, Lacquer Finishes',
                'experience_years': 6,
                'hourly_rate': 550.00,
                'service_area': 'Secunderabad, Begumpet, Hitech City',
                'rating': 4.60,
                'total_reviews': 18,
                'total_earnings': 42000.00
            }
        )
        print("   - Carpenter 'mike_carpenter' and profile created")

    # 4. Create Service Categories
    print("\n2. Seeding Service Categories...")
    categories = {
        'living_room': ('Living Room', 'Custom sofa frameworks, coffee tables, and accent walls.', 'couch'),
        'bedroom': ('Bedroom', 'Bespoke bedframes, wardrobes, side tables, and dressing units.', 'credit-card'),
        'kitchen': ('Kitchen', 'Modular cabinets, drawers, counter wood fittings and pantry cupboards.', 'database'),
        'dining': ('Dining', 'Premium dining tables, chairs, bar stools, and buffet cabinets.', 'coffee'),
        'office': ('Office', 'Executive office desks, bookcases, study panels, and document cabinets.', 'briefcase'),
        'outdoor': ('Outdoor', 'Teak wood deck chairs, garden benches, pergolas, and outdoor dining tables.', 'sun'),
        'kids_furniture': ('Kids Furniture', 'Safe kids bunk beds, toy storage chests, study desks, and mini closets.', 'smile'),
        'doors_storage': ('Doors & Storage', 'Sliding doors, entrance doors, storage chests, and shoe organizers.', 'archive')
    }
    
    cat_objs = {}
    for key, (name, desc, icon) in categories.items():
        cat, c_created = ServiceCategory.objects.get_or_create(
            name=name,
            defaults={'description': desc, 'icon': icon, 'is_active': True}
        )
        cat_objs[key] = cat
        if c_created:
            print(f"   - Category '{name}' created")

    # 5. Create Services
    print("\n3. Seeding Service Offerings...")
    services_list = [
        (cat_objs['living_room'], 'Sofa Framework & Repair', 'Structure rebuilding and spring/foam restoration.', 4500.00, '3-5 Days'),
        (cat_objs['living_room'], 'Wooden Floor Polishing', 'Sanding and multiple coats of polyurethane varnish.', 8000.00, '2 Days'),
        (cat_objs['kitchen'], 'Cabinet Assembly & Hinges', 'Installation of soft-close hinges and handles.', 3500.00, '1 Day'),
        (cat_objs['kitchen'], 'Modular Wardrobe Fitting', 'Complete assembly of modular ply panels and shelves.', 15000.00, '4 Days'),
        (cat_objs['bedroom'], 'Bespoke Bedframe Assembly', 'Solid wood frame construction with headboard fittings.', 9500.00, '3 Days'),
        (cat_objs['outdoor'], 'Teak Deck Restorations', 'Stripping wood stain, sanding, and weatherproof coat.', 6000.00, '2 Days'),
        (cat_objs['doors_storage'], 'Sliding Door Track Fitting', 'Alignment of sliding door rollers and track replacements.', 2500.00, '4 Hours')
    ]
    
    for cat, name, desc, price, duration in services_list:
        svc, s_created = Service.objects.get_or_create(
            name=name,
            defaults={
                'category': cat,
                'description': desc,
                'base_price': price,
                'duration_estimate': duration,
                'is_available': True,
                'is_featured': True
            }
        )
        if s_created:
            print(f"   - Service '{name}' created")

    # 6. Create Furniture Catalog
    print("\n4. Seeding Furniture Catalog...")
    FurnitureCatalog.objects.all().delete()
    
    import random
    
    prefixes = ["Minimalist", "Modern", "Classic", "Rustic", "Vintage", "Scandinavian", "Contemporary", "Japanese Zen", "Industrial Loft", "Royal Heritage", "Art Deco", "Mid-Century", "Bohemian", "Coastal", "Traditional"]
    
    wood_materials = [
        ("Burmese Teak", 1.8),
        ("Black Walnut", 1.6),
        ("African Mahogany", 1.5),
        ("American White Oak", 1.4),
        ("Sheesham Wood", 1.2),
        ("Indian Rosewood", 1.7),
        ("Red Cedar", 1.1),
        ("Hard Rock Maple", 1.3),
        ("White Ash", 1.2),
        ("Scots Pine", 0.9),
        ("Cherry Wood", 1.5)
    ]
    
    category_images = {
        'living_room': [
            "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80"
        ],
        'bedroom': [
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80"
        ],
        'kitchen': [
            "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80"
        ],
        'dining': [
            "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=600&q=80"
        ],
        'office': [
            "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=600&q=80"
        ],
        'outdoor': [
            "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1582281227099-7f45b3b395c8?auto=format&fit=crop&w=600&q=80"
        ],
        'kids_furniture': [
            "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=600&q=80"
        ],
        'doors_storage': [
            "https://images.unsplash.com/photo-1591871937573-74dbba515c4c?auto=format&fit=crop&w=600&q=80",
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80"
        ]
    }
    
    product_types = {
        'living_room': [
            ("Coffee Table", 8000, "120cm x 60cm x 45cm", "Perfect center table for modern living rooms with elegant grain finishes."),
            ("Credenza Console", 25000, "160cm x 45cm x 75cm", "Spacious dining or living console with smooth sliding panels."),
            ("TV Accent Console", 18000, "180cm x 40cm x 50cm", "Sleek low-profile TV stand with wire routing and shelf storage."),
            ("Sofa Framework", 22000, "200cm x 85cm x 75cm", "Solid wood structure for a 3-seater sofa, built for structural integrity."),
            ("Armchair Frame", 9500, "75cm x 80cm x 85cm", "Ergonomic accent chair wooden frame with classic joint joinery."),
            ("Sideboard Cabinet", 28000, "150cm x 45cm x 85cm", "Elegant storage sideboard featuring adjustable inner shelving."),
            ("Lounge Chair", 12000, "85cm x 75cm x 90cm", "Relaxing wooden armchair framework with natural oil finish."),
            ("Nesting Tables", 6500, "Set of 3 (Various Sizes)", "Space-saving trio of side tables nested perfectly together."),
            ("Display Cabinet", 32000, "90cm x 40cm x 180cm", "Tall wood-and-glass cabinet to display books and collectibles."),
            ("Bookshelf Tower", 15000, "80cm x 30cm x 160cm", "Multi-tier open shelf bookcase for living room storage.")
        ],
        'bedroom': [
            ("King Bedframe", 35000, "210cm x 190cm x 110cm", "Premium king-size bed frame featuring heavy headboard columns."),
            ("Queen Bedframe", 28000, "200cm x 160cm x 100cm", "Sturdy queen-size wooden bed frame with underbed storage options."),
            ("Nightstand Drawer", 5500, "45cm x 40cm x 55cm", "Compact bedside table with single soft-close drawer."),
            ("Wardrobe Closet", 48000, "120cm x 60cm x 210cm", "Spacious 2-door wardrobe with hanging rod and interior drawers."),
            ("Dresser Chest", 24000, "90cm x 50cm x 110cm", "5-drawer chest of drawers with solid wood handles and runner tracks."),
            ("Vanity Dressing Table", 19500, "100cm x 45cm x 140cm", "Dresser with built-in mirror frame and jewelry organizer compartments."),
            ("Blanket Trunk", 11000, "100cm x 50cm x 50cm", "Traditional storage chest with brass hinges and safety lid stay."),
            ("Bedside Stool", 4000, "40cm x 40cm x 45cm", "Minimalist multi-purpose wooden stool or side platform."),
            ("Canopy Bed Frame", 42000, "210cm x 190cm x 220cm", "Four-poster canopy bed frame for a majestic bedroom styling."),
            ("Valet Stand", 4800, "45cm x 35cm x 115cm", "Wooden suit organizer stand with hanger and shoe rack.")
        ],
        'kitchen': [
            ("Modular Cabinet Set", 45000, "Custom Built to Fit", "Upper and lower modular cabinet set using moisture-resistant panels."),
            ("Kitchen Island Table", 32000, "150cm x 80cm x 90cm", "Sturdy prep table with built-in drawers and towel racks."),
            ("Pantry Cupboard", 38000, "90cm x 45cm x 190cm", "Tall kitchen organizer with adjustable door shelves and slide-out bins."),
            ("Countertop Panel", 12000, "200cm x 60cm x 4cm", "Durable thick slab kitchen counter surface treated with food-safe oil."),
            ("Floating Plate Shelves", 5000, "90cm x 25cm x 30cm", "Wall-mounted plate rack with integrated wooden dowels."),
            ("Breadbox Utility Drawer", 3500, "40cm x 30cm x 25cm", "Countertop breadbox with roll-top lid and crumb catcher."),
            ("Hanging Mug Rack", 2200, "60cm x 10cm x 40cm", "Wall hanger with brass hooks for coffee mugs and utensils."),
            ("Wine Bottle Rack", 7500, "80cm x 30cm x 45cm", "12-bottle horizontal storage shelf with glass holder slots."),
            ("Spice Cabinet Organizer", 4000, "45cm x 15cm x 60cm", "Spice cabinet with glass doors for organizing seasonings."),
            ("Lazy Susan Unit", 6000, "Diameter 60cm", "Rotating wooden turntable tray for kitchen countertops.")
        ],
        'dining': [
            ("Dining Table", 26000, "180cm x 90cm x 75cm", "6-seater spacious wooden dining table with tapered legs."),
            ("Dining Chair Set", 18000, "Set of 4 (Standard)", "Set of 4 matching wooden dining chairs with contoured backs."),
            ("Buffet Sideboard", 30000, "160cm x 45cm x 85cm", "High-capacity server table with doors and cutlery drawers."),
            ("Bar Stool Set", 8500, "Set of 2 (Standard)", "Pair of high-top stools with comfortable wooden footrests."),
            ("Dining Bench", 9000, "150cm x 35cm x 45cm", "Sleek wooden bench matching standard dining tables."),
            ("Wine Buffet Cabinet", 34000, "110cm x 40cm x 100cm", "Storage unit with stemware racks and pull-out prep tray."),
            ("China Display Hutch", 45000, "120cm x 45cm x 195cm", "Classic dining display hutch with glass cabinets and drawers."),
            ("Tabletop Lazy Susan", 3200, "Diameter 50cm", "Smooth spinning serving turntable tray for large dining tables."),
            ("Server Cart on Wheels", 12500, "80cm x 45cm x 85cm", "Mobile serving trolley with wooden shelves and bottle locks."),
            ("Pub Height Table", 14500, "90cm x 90cm x 105cm", "High-top bistro table, perfect for small dining spaces.")
        ],
        'office': [
            ("Executive Desk", 32000, "160cm x 75cm x 76cm", "Spacious professional desk with built-in file drawers and modesty panel."),
            ("Floating Desk Panel", 9500, "120cm x 50cm x 15cm", "Wall-mounted compact study desk with cable management drawer."),
            ("Bookcase Cabinet", 24000, "90cm x 30cm x 180cm", "Tall bookcase with two lower drawers and four adjustable shelves."),
            ("Document Desk Organizer", 2500, "35cm x 25cm x 20cm", "Desktop letter tray and document sorting box."),
            ("File Cabinet Tower", 14000, "50cm x 45cm x 100cm", "3-drawer lockable filing cabinet for office folders."),
            ("Study Station Desk", 18500, "130cm x 60cm x 75cm", "Perfect home office desk with keyboard tray and monitor shelf."),
            ("Printer Utility Stand", 6500, "60cm x 50cm x 65cm", "Rolling printer stand with paper storage and drawer."),
            ("Conference Table", 55000, "240cm x 120cm x 76cm", "Large boardroom table featuring solid wood live edge profiling."),
            ("Corner L-Desk", 38000, "150cm x 150cm x 76cm", "Space-saving L-shaped office corner workstation."),
            ("Monitor Riser Stand", 1800, "50cm x 20cm x 10cm", "Ergonomic wooden laptop or monitor riser shelf.")
        ],
        'outdoor': [
            ("Patio Deck Chair Set", 12000, "Set of 2 (Standard)", "Pair of folding outdoor lounge chairs coated with weatherproof sealant."),
            ("Garden Bench", 14000, "150cm x 60cm x 85cm", "Traditional outdoor bench with slatted seat and curved armrests."),
            ("Pergola Canopy Beam", 75000, "3m x 3m x 2.4m", "Heavy-duty outdoor timber frame pergola set, perfect for gardens."),
            ("Balcony Planter Box", 3500, "80cm x 30cm x 40cm", "Elevated planter trough for balcony gardening with drainage holes."),
            ("Outdoor Picnic Table", 28000, "180cm x 140cm x 75cm", "A classic outdoor table with integrated benches, seats 6-8."),
            ("Porch Swing Frame", 22000, "160cm x 80cm x 65cm", "Hanging wooden swing bench with heavy rope loops, fits 2 people."),
            ("Sun Lounger Bed", 16000, "200cm x 65cm x 35cm", "Adjustable back outdoor pool lounger with pull-out tray."),
            ("Adirondack Lounge Chair", 8500, "90cm x 75cm x 95cm", "Classic slanted outdoor lounge chair with wide flat armrests."),
            ("Outdoor Bar Table", 15000, "120cm x 60cm x 110cm", "Weatherproof high-top table, perfect for patio gatherings."),
            ("Octagonal Gazebo Frame", 95000, "Diameter 3.5m", "Majestic garden timber pavilion frame for shade and events.")
        ],
        'kids_furniture': [
            ("Bunk Bed Frame", 38000, "200cm x 100cm x 160cm", "Safe wooden bunk bed with integrated ladder and safety rails."),
            ("Toy Storage Chest", 8500, "80cm x 45cm x 50cm", "Large toy chest featuring a soft-close safety lid hinge."),
            ("Kids Study Desk Set", 12000, "90cm x 50cm x 60cm", "Height-adjustable children's desk and chair set."),
            ("Kids Bookshelf House", 9500, "70cm x 30cm x 120cm", "Playful house-shaped storage shelves for books and toys."),
            ("Nursery Rocking Chair", 16000, "70cm x 80cm x 95cm", "Comfortable nursing rocker with smooth rocking solid runners."),
            ("Mini Wardrobe", 22000, "80cm x 50cm x 140cm", "Short wardrobe with hanging rack and drawer for children's room."),
            ("Toddler Bed Frame", 14000, "145cm x 75cm x 60cm", "Low bed frame with side safety guard panels for toddlers."),
            ("Activity Play Table", 8000, "60cm x 60cm x 50cm", "Smooth kids play table with built-in paper roll feed."),
            ("Toddler Step Stool", 2500, "40cm x 35cm x 30cm", "Double step wood stool with handle cutouts for kids safety."),
            ("Nursery Changing Table", 17500, "90cm x 50cm x 95cm", "Changing dresser cabinet with safety rails and side utility shelf.")
        ],
        'doors_storage': [
            ("Sliding Wardrobe Door", 11000, "200cm x 90cm", "Modern sliding door panel with premium track roller guides."),
            ("Flush Entrance Door", 18000, "210cm x 95cm x 4cm", "Solid wood main door slab with weatherproofing and lock prep."),
            ("Storage Trunk Chest", 12500, "90cm x 45cm x 50cm", "Durable wooden storage trunk chest with rustic metal latch."),
            ("Shoe Bench Organizer", 7800, "100cm x 35cm x 45cm", "Foyer shoe storage bench with soft cushion seat placement."),
            ("Utility Storage Tower", 16500, "50cm x 40cm x 170cm", "Slim vertical shelf cabinet for towels, linens or utilities."),
            ("Wall Key Cabinet", 2200, "30cm x 10cm x 40cm", "Rustic entryway key hanger cupboard with magnetic lock doors."),
            ("Entryway Console Table", 14000, "110cm x 35cm x 80cm", "Slim profile hallway table with two drawers for keys and mail."),
            ("Corner Book Shelf", 6000, "35cm x 35cm x 150cm", "5-tier corner display unit maximizing corner spaces."),
            ("Decorative Wood Chest", 9500, "60cm x 35cm x 40cm", "Hand-painted small wooden treasure chest for keepsakes."),
            ("Room Divider Partition", 15000, "180cm x 3cm x 180cm", "3-panel folding screen room separator with latticework.")
        ]
    }

    catalog_items_to_create = []
    for cat_key, items in product_types.items():
        category_obj = cat_objs[cat_key]
        for base_name, base_price, dims, base_desc in items:
            # We want 7 different wood versions for each item to yield 560 items total
            seed_val = sum(ord(c) for c in base_name)
            random.seed(seed_val)
            woods_to_use = random.sample(wood_materials, 7)
            
            for wood_name, multiplier in woods_to_use:
                prefix = random.choice(prefixes)
                name = f"{prefix} {wood_name} {base_name}"
                price = int(base_price * multiplier)
                price = (price // 100) * 100 # Round to nearest 100
                
                description = f"{prefix} design. {base_desc} Crafted from premium {wood_name} for maximum durability, beautiful grain aesthetics, and exceptional strength."
                
                # Fetch a random image for this category
                img_list = category_images.get(cat_key, [""])
                img_url = random.choice(img_list) if img_list else ""
                
                catalog_items_to_create.append(FurnitureCatalog(
                    name=name,
                    description=description,
                    category=category_obj,
                    price=price,
                    dimensions=dims,
                    material=wood_name,
                    image_url=img_url,
                    customization_available=random.choice([True, True, False]),
                    is_featured=random.choice([True, False, False, False])
                ))

    # Bulk create catalog items
    FurnitureCatalog.objects.bulk_create(catalog_items_to_create)
    print(f"   - Successfully generated and bulk-created {len(catalog_items_to_create)} unique furniture catalog items!")

    # 7. Create Inspiration Posts
    print("\n5. Seeding Design Inspiration Posts...")
    InspirationPost.objects.all().delete()
    
    inspirations = [
        # Living Room
        ("Scandinavian Oak Bench", "Living Room", "American White Oak", "🪵", "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80", 120),
        ("Mid-Century Walnut Credenza", "Living Room", "Black Walnut", "📺", "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=600&q=80", 215),
        ("Luxury Wood TV Slats Wall", "Living Room", "Teak Wood", "🧱", "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80", 310),
        ("Oak Wood Coffee Table", "Living Room", "Red Oak", "☕", "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=600&q=80", 95),
        ("Floating Wood Louvers", "Living Room", "White Oak", "🪵", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80", 140),
        ("Modern Teak Armchair", "Living Room", "Burmese Teak", "🪑", "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80", 185),
        ("Minimalist Pine Sideboard", "Living Room", "Scots Pine", "🚪", "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=600&q=80", 72),
        ("Rustic Oak Console Table", "Living Room", "English Oak", "🪵", "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80", 112),
        ("Live Edge Walnut Dining Table", "Living Room", "Claro Walnut", "🍽️", "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80", 410),
        ("Woven Rattan Lounge Chair", "Living Room", "Rattan & Ash", "🛋️", "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=600&q=80", 135),

        # Kitchen
        ("Soft-Close Walnut Pantry", "Kitchen", "Black Walnut", "🍽️", "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80", 240),
        ("Oak Kitchen Island", "Kitchen", "White Oak", "🍳", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80", 312),
        ("Moisture Resistant Cabinets", "Kitchen", "Marine Ply & Oak", "🗄️", "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80", 195),
        ("Ash Wood Floating Shelves", "Kitchen", "White Ash", "📚", "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=600&q=80", 88),
        ("Walnut Veneer Overlays", "Kitchen", "Black Walnut", "🪵", "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80", 115),
        ("Pine Breadbox & Utility Drawers", "Kitchen", "Radiata Pine", "🍞", "https://images.unsplash.com/photo-1599696848652-f0ff23bc911f?auto=format&fit=crop&w=600&q=80", 64),
        ("Maple Hanging Cabinets", "Kitchen", "Hard Maple", "🚪", "https://images.unsplash.com/photo-1565183997392-2f6f122e5912?auto=format&fit=crop&w=600&q=80", 147),
        ("Acacia Countertops", "Kitchen", "Acacia Wood", "🔪", "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=600&q=80", 220),
        ("Bespoke Cutlery Drawers", "Kitchen", "Beech Wood", "🍴", "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=600&q=80", 93),
        ("Warm Cedar Wine Rack", "Kitchen", "Red Cedar", "🍷", "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=600&q=80", 160),

        # Bedroom
        ("Bespoke Mahogany Bedframe", "Bedroom", "African Mahogany", "🛏️", "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80", 350),
        ("Oak Wardrobe Fitting", "Bedroom", "Red Oak", "👗", "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=600&q=80", 280),
        ("Solid Pine Side Tables", "Bedroom", "White Pine", "⏰", "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80", 125),
        ("Walnut Vanity Dressing Unit", "Bedroom", "Black Walnut", "💄", "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80", 195),
        ("Teak Headboard Panels", "Bedroom", "Burmese Teak", "🛏️", "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=600&q=80", 210),
        ("Cedar Blanket Trunk", "Bedroom", "Red Cedar", "📦", "https://images.unsplash.com/photo-1617317840156-83bd8e2636f2?auto=format&fit=crop&w=600&q=80", 94),
        ("Maple Dresser Chest", "Bedroom", "Hard Maple", "👕", "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80", 182),
        ("Birch Wood Bedside Stool", "Bedroom", "Yellow Birch", "🪑", "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=600&q=80", 79),
        ("Woven Cane Headboard", "Bedroom", "Ash & Cane", "🛏️", "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=600&q=80", 165),
        ("Rosewood Jewelry Storage", "Bedroom", "Indian Rosewood", "💎", "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=600&q=80", 108),

        # Outdoor
        ("Weatherproof Teak Deck Chair", "Outdoor", "Burmese Teak", "🌿", "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=600&q=80", 295),
        ("Burmese Teak Patio Deck", "Outdoor", "Burmese Teak", "🏡", "https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=600&q=80", 412),
        ("Cedar Garden Bench", "Outdoor", "Red Cedar", "🪵", "https://images.unsplash.com/photo-1582281227099-7f45b3b395c8?auto=format&fit=crop&w=600&q=80", 154),
        ("Redwood Pergola Canopy", "Outdoor", "California Redwood", "🎪", "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?auto=format&fit=crop&w=600&q=80", 380),
        ("Teak Balcony Louver Box", "Outdoor", "Burmese Teak", "📦", "https://images.unsplash.com/photo-1591871937573-74dbba515c4c?auto=format&fit=crop&w=600&q=80", 87),
        ("Wooden Planter Stands", "Outdoor", "Scots Pine", "🪴", "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=600&q=80", 124),
        ("Pine Outdoor Dining Table", "Outdoor", "Radiata Pine", "🍽️", "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80", 198),
        ("Acacia Pool Deck", "Outdoor", "Acacia Wood", "🏊", "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80", 215),
        ("Bespoke Wooden Mailbox", "Outdoor", "Red Cedar", "📬", "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80", 72),
        ("Adirondack Lounger Bench", "Outdoor", "White Cedar", "🛋️", "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80", 143),

        # Office
        ("Floating Maple Desk Panel", "Office", "Hard Rock Maple", "💻", "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80", 310),
        ("Executive Walnut Desk", "Office", "Black Walnut", "💼", "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80", 412),
        ("Floating Birch Shelves", "Office", "Yellow Birch", "📚", "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=600&q=80", 154),
        ("Hard Maple Drawer Unit", "Office", "Hard Maple", "🗄️", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80", 188),
        ("Mahogany Bookcase Cabinet", "Office", "African Mahogany", "📖", "https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&w=600&q=80", 220),
        ("Conference Table Live-Edge", "Office", "English Walnut", "🤝", "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=600&q=80", 345),
        ("Cedar Document Organizer", "Office", "Red Cedar", "📁", "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=600&q=80", 67),
        ("Modular Studio Desk", "Office", "Scots Pine & Steel", "💻", "https://images.unsplash.com/photo-1599696848652-f0ff23bc911f?auto=format&fit=crop&w=600&q=80", 175),
        ("Solid Pine File Cabinet", "Office", "Radiata Pine", "📁", "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=600&q=80", 120),
        ("Minimalist Study Station", "Office", "White Oak", "📚", "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80", 195)
    ]
    for title, cat, wood, emoji, img_url, likes in inspirations:
        InspirationPost.objects.create(
            customer=admin_user,
            title=title,
            category=cat,
            wood=wood,
            emoji=emoji,
            image_url=img_url,
            likes=likes
        )
        print(f"   - Inspiration post '{title}' created")

    # 8. Create Demo Booking and Timelines
    print("\n6. Seeding Demo Booking and Timeline Steps...")
    booking, b_created = Booking.objects.get_or_create(
        customer=customer_user,
        carpenter=carpenter1,
        service_name="Custom TV Accent Wall",
        defaults={
            'description': 'Assembly of vertical pine louvers and mounting backing board for 65-inch television.',
            'address': 'Hitech City, Hyderabad',
            'scheduled_date': timezone.now().date() + datetime.timedelta(days=3),
            'scheduled_time': datetime.time(10, 0),
            'estimated_duration': '2 Days',
            'price': 18500.00,
            'status': 'in_progress',
            'notes': 'Customer requested dark walnut polish finish.',
            'is_emergency': False,
            'tracking_id': 'TRK-98231-WD',
            'latitude': 17.4485,
            'longitude': 78.3845,
            'current_city': 'Madhapur, Hyderabad'
        }
    )
    
    if b_created:
        print("   - Demo Booking 'Custom TV Accent Wall' created")
        
        # Seed timeline steps for this booking
        BookingTimelineStep.objects.create(booking=booking, step_name="Order Placed", status="completed", remarks="Accent wall layout confirmed.")
        BookingTimelineStep.objects.create(booking=booking, step_name="Design Approved", status="completed", remarks="Pine slats grain profile selected.")
        BookingTimelineStep.objects.create(booking=booking, step_name="Construction", status="active", remarks="Slats are being cut to 2.4m length and polished.")
        BookingTimelineStep.objects.create(booking=booking, step_name="Polishing & Finish", status="pending", remarks="")
        BookingTimelineStep.objects.create(booking=booking, step_name="Delivery Transit", status="pending", remarks="")
        BookingTimelineStep.objects.create(booking=booking, step_name="Completed", status="pending", remarks="")
        print("   - Seeding Timeline steps complete")

    print("\nSUCCESS: SEEDING COMPLETE! The database is now ready for use!")
    print("="*70 + "\n")

if __name__ == "__main__":
    seed_database()
