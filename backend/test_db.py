
from sqlalchemy import inspect
from app.db.database import engine

try:
    inspector = inspect(engine)

    print("\nDATABASE CONNECTED SUCCESSFULLY!")
    print("\nTables found:")

    for table in inspector.get_table_names():
        print(f"\nTable: {table}")

        for column in inspector.get_columns(table):
            print(
                f"  - {column['name']} "
                f"({column['type']})"
            )

except Exception as error:
    print("Error:", error)

