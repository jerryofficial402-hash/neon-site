"""Neon price formula test tool (benchmarked against Navi's public Car Shipping Cost Index, Aug-Oct 2026).

Usage:
  python seo/pricing/quote.py 22191 33101                 # sedan, open, running, this month
  python seo/pricing/quote.py 22191 33101 --miles 920     # use your own driving miles
  python seo/pricing/quote.py 22191 33101 --type suv --enclosed --inop --month 7

Formula:
  base      = $676 + $0.42 x driving miles           (fit on 53 non-seasonal Navi lanes)
  season    = Oct-Mar: Northeast/Mid-Atlantic -> Florida +14%, Florida -> Northeast -14%
              Apr-May: the reverse (northbound rush)   Jun-Sep: no change
  vehicle   = sedan +$0, SUV +$150, van +$200, pickup +$250   (guess: Navi does not publish this)
  enclosed  = x1.55   (Navi: +40-70%)
  inop      = +$250   (Navi: +$150-350)
  shown as price +/- 8%, rounded to $10

--model nexus (fit on 181 city-to-city rows from Nexus's public city pages, Dec 2026):
  standard  = $52.7 x miles^0.402     (avg error 6%; no season or direction effect found)
  expedited = standard x1.48          enclosed = standard x1.56
  vehicle / inop: same guesses as above (Nexus does not publish them)
"""
import argparse
import datetime
import json
import math
import urllib.request

BASE_FIXED = 676
PER_MILE = 0.42
ROAD_FACTOR = 1.2  # straight-line -> driving miles (same as js/calculator.js)
SEASON = 0.14
SNOWBIRD_ORIGINS = {"NY", "NJ", "MA", "CT", "RI", "NH", "VT", "ME", "PA", "MD", "DE", "DC", "VA", "OH", "MI"}
VEHICLE_ADD = {"sedan": 0, "suv": 150, "van": 200, "pickup": 250}


def zip_info(zip_code):
    with urllib.request.urlopen(f"https://api.zippopotam.us/us/{zip_code}", timeout=15) as r:
        p = json.load(r)["places"][0]
    return p["place name"], p["state abbreviation"], float(p["latitude"]), float(p["longitude"])


def driving_miles(a, b):
    lat1, lon1, lat2, lon2 = map(math.radians, (a[2], a[3], b[2], b[3]))
    h = math.sin((lat2 - lat1) / 2) ** 2 + math.cos(lat1) * math.cos(lat2) * math.sin((lon2 - lon1) / 2) ** 2
    return 2 * 3958.8 * math.asin(math.sqrt(h)) * ROAD_FACTOR


def season_factor(from_state, to_state, month):
    south = from_state in SNOWBIRD_ORIGINS and to_state == "FL"
    north = from_state == "FL" and to_state in SNOWBIRD_ORIGINS
    if month in (10, 11, 12, 1, 2, 3):
        return 1 + SEASON if south else 1 - SEASON if north else 1
    if month in (4, 5):
        return 1 + SEASON if north else 1 - SEASON if south else 1
    return 1


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("pickup_zip")
    ap.add_argument("delivery_zip")
    ap.add_argument("--miles", type=float, help="driving miles; default = estimate from ZIPs")
    ap.add_argument("--type", default="sedan", choices=VEHICLE_ADD)
    ap.add_argument("--enclosed", action="store_true")
    ap.add_argument("--inop", action="store_true")
    ap.add_argument("--month", type=int, default=datetime.date.today().month)
    ap.add_argument("--model", default="navi", choices=["navi", "nexus"])
    ap.add_argument("--expedited", action="store_true", help="nexus model only: x1.48")
    a = ap.parse_args()

    f, t = zip_info(a.pickup_zip), zip_info(a.delivery_zip)
    miles = a.miles or driving_miles(f, t)
    if a.model == "nexus":
        base = 52.7 * miles ** 0.402
        s = 1.0
        enclosed_x = 1.56
        formula = f"$52.7 x {miles:,.0f}^0.402"
    else:
        base = BASE_FIXED + PER_MILE * miles
        s = season_factor(f[1], t[1], a.month)
        enclosed_x = 1.55
        formula = f"$676 + $0.42 x {miles:,.0f}"
    price = base * s + VEHICLE_ADD[a.type]
    if a.expedited and a.model == "nexus" and not a.enclosed:
        price *= 1.48
    if a.enclosed:
        price *= enclosed_x
    if a.inop:
        price += 250
    r10 = lambda x: int(round(x / 10) * 10)

    print(f"{f[0]}, {f[1]} {a.pickup_zip}  ->  {t[0]}, {t[1]} {a.delivery_zip}")
    print(f"Miles: {miles:,.0f}{' (given)' if a.miles else ' (estimated)'}")
    print(f"Model: {a.model} | Base: {formula} = ${base:,.0f}")
    print(f"Season (month {a.month}): x{s:.2f}")
    print(f"Vehicle: {a.type} +${VEHICLE_ADD[a.type]}" + (f" | enclosed x{enclosed_x}" if a.enclosed else "") + (" | inop +$250" if a.inop else ""))
    print(f"PRICE: ${r10(price):,}   (range ${r10(price * 0.92):,} - ${r10(price * 1.08):,})")


if __name__ == "__main__":
    main()
