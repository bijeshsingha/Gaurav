import pandas as pd
import sys

def main():
    try:
        df = pd.read_excel('KhetSim_Kisan_Personas_Enriched.xlsx')
        df.to_csv('KhetSim/public/KhetSim_Kisan_Personas_Enriched.csv', index=False)
        print("Successfully converted KhetSim_Kisan_Personas_Enriched.xlsx to KhetSim/public/KhetSim_Kisan_Personas_Enriched.csv")
    except Exception as e:
        print(f"Error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
