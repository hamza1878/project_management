import pandas as pd

# From dictionary
data = {
    "Name": ["Alice", "Bob", "Charlie", "David"],
    "Age": [25, 30, 35, 40],
    "Grade": [85, 90, 95, 88]
}
#save data to data frame
df = pd.DataFrame(data)

#print(df.head())   # first 5 rows,show the data with a column header and number index
#print(df.info())   # data types + null check
#print(df.describe()) # stats summary

# Select column
#print(df["Name"]+"  "+df["Age"].astype(str))  # convert Age to string for concatenation

# Select multiple columns
#print(df[["Name", "Grade"]])

# Select rows by index
print(df.iloc[0])   # first row
#print(df.loc[1])    # row with index=1

# Filter
#print(df[df["Age"] > 30])  # people older than 30
if not df[df["Age"] > 30].empty:
    print("There are people older than 30 in the dataset.")
else:
    print("There are no people older than 30 in the dataset.")
# Filter with multiple conditions
"Cleaning Data"
dirty = pd.DataFrame({
    "Name": ["Alice", None, "Alice", None],
    "Age": [25, 44, 25, 22],
    "Grade": [85, 90, 105, None]
})

# Check missing
print(dirty.isnull().sum())

# Drop rows with missing values
#cleaned = dirty.dropna()
#print(cleaned)
# Fill missing
filled = dirty.fillna({"Age": dirty["Age"].mean(), "Grade": dirty["Grade"].mean()})
print(filled)
# Remove duplicates
#unique = dirty.drop_duplicates()
#print(unique)


"Transformations"
# Sorting
#print(df.sort_values("Grade", ascending=True))

# Grouping + Aggregation
print(df.groupby("Age")["Grade"].mean())

# Renaming
#df = df.rename(columns={"Grade": "Score"})
#print(df)
# Changing type
#df["Age"] = df["Age"].astype(float)

# Merging DataFrames
df2 = pd.DataFrame({
    "Name": ["Alice", "Bob"],
    "City": ["New York", "London"],
    "Country": ["USA", "UK"]
  
  
})
merged = pd.merge(df, df2, on="Name")
print(merged)

import matplotlib.pyplot as plt
import pandas as pd

students = pd.DataFrame({
    "Name": ["Alice", "Bob", "Charlie", "David"],
    "Age": [25, 30, 35, 40],
    "Grade": [85, 90, 95, 88]
})
#students= students.sort_values("Grade", ascending=True)
#plt.plot(students["Name"], students["Grade"], marker="o", color="blue", linestyle="-")

#plt.show()
#plt.bar(students["Name"], students["Grade"], color="skyblue")
#plt.title("Student Grades")
#plt.xlabel("Name")
#plt.ylabel("Grade")
#plt.show()
#import matplotlib.pyplot as plt

#data = [10, 20, 20, 22, 23, 25, 25, 26, 30, 30, 32, 35, 36, 40]

#plt.hist(data, bins=5, color="skyblue", edgecolor="black")
#plt.title("Histogram des données")
#plt.xlabel("Valeurs")
#plt.ylabel("Fréquence")
#plt.show()
plt.scatter(students["Age"], students["Grade"], color="red", marker="o", alpha=0.5)
plt.title("Age vs Grade")
plt.xlabel("Age")
plt.ylabel("Grade")
plt.show()
