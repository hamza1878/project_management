import pandas as pd
'''
df = pd.DataFrame({
    "Product": ["A", "B", "A", "C", "B", "A"],
    "Month": ["Jan", "Jan", "Feb", "Feb", "Mar", "Mar"],
    "Sales": [100, 200, 150, 300, 250, None]
})
def custom_function(series):
      return series[df.loc[series.index, "Product"].isin(["A", "B"])].sum()


# Group by product
print(df.groupby("Product")["Sales"].sum())

# Multiple aggregations
print(df.groupby("Product")["Sales"].agg(["mean", "max", "min"]))
result = df.groupby("Product")["Sales"].agg(["mean", "max", "min", custom_function])

print(result)

# Pivot table
print(df.pivot_table(values="Sales", index="Product", columns="Month", aggfunc="sum"))
print(df.fillna(df["Sales"].sum()))
'''


#Merging & Joining
import pandas as pd

df1 = pd.DataFrame({"Name": ["Alice", "Bob"], "Age": [25, 30]})
df2 = pd.DataFrame({"Name": ["Charlie", "David"], "Age": [35, 40]})
df3 = pd.DataFrame({"Name": ["alice", "gorge"], "Age": [35, 40]})

# Vertical concat
vertical = pd.concat([df1, df2,df3],ignore_index=True)
print("Vertical Concatenation:\n", vertical)

# Horizontal concat
df3 = pd.DataFrame({"Score": [85, 90, 45]})
horizontal = pd.concat([df1, df2, df3], axis=1,ignore_index=True)
print("\nHorizontal Concatenation:\n", horizontal)
