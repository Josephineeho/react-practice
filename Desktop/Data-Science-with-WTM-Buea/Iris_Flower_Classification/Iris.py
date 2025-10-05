import pandas as pd
from sklearn.datasets import load_iris
# import seaborn as sns
import matplotlib.pyplot as plt

from sklearn.model_selection import train_test_split

from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score



#loading the dataset
iris = load_iris()
data = pd.DataFrame(data=iris.data, columns=iris.feature_names)
data['species'] = iris.target

#check for missing values
print("checking for missing values: ", data.isnull().sum())

#Display the first few rows
print(data.head())

# statistic summary
data.describe()

# pairplot to visualize the relationship
# sns.pairplot(data,  hue='species')
# plt.show()

# Visualize relationships using Matpltlib scatter plot
fig, axs = plt.subplots(2, 2, figsize=(10, 8) )

#plot 1: Sepal length vs sepal width
axs[0, 0].scatter(data['sepal length (cm)'], data['sepal width (cm)'], c= data['species'], cmap='viridis')
axs[0, 0].set_xlabel('Sepal Length (cm)')
axs[0, 0].set_ylabel('Sepal Width (cm)')
axs[0, 0].set_title('Sepal Length vs. width')

#plot 2: Petal length vs Petal width
axs[0, 1].scatter(data['petal length (cm)'], data['petal width (cm)'], c= data['species'], cmap='viridis')
axs[0, 1].set_xlabel('Petal Length (cm)')
axs[0, 1].set_ylabel('Petal Width (cm)')
axs[0, 1].set_title('Petal Length vs. width')

#plot 3: Sepal length vs Petal Length
axs[1, 0].scatter(data['sepal length (cm)'], data['petal length (cm)'], c= data['species'], cmap='viridis')
axs[1, 0].set_xlabel('Sepal Length (cm)')
axs[1, 0].set_ylabel('Petal Length (cm)')
axs[1, 0].set_title('Sepal Length vs. Petal Length')

#plot 4: Sepal Width vs Petal width
axs[1, 1].scatter(data['sepal width (cm)'], data['petal width (cm)'], c= data['species'], cmap='viridis')
axs[1, 1].set_xlabel('Sepal Width (cm)')
axs[1, 1].set_ylabel('Petal Width (cm)')
axs[1, 1].set_title('Sepal Width vs. Petal Width')

fig.suptitle('Iris  Features Relationship')
fig.colorbar(axs[0, 0].collections[0], ax=axs, label='species(0: Setosa, 1: Versicolor, 2: Virginica)')
plt.tight_layout()
plt.savefig('Iris_feature_relationships.png')
plt.show()


# split the data

x_train, x_test, y_train, y_test = train_test_split(iris.data, iris.target,
                                    test_size= 0.2, random_state= 42)

# step 1: Initialize the KNN model 
knn = KNeighborsClassifier(n_neighbors=5)

# Step 2: Train the model on the training data
knn.fit(x_train, y_train)

# Step 3: Use the trained model to make predictions on the test data
y_pred = knn.predict(x_test)

# Step 4: calculate the accuracy of the model
accuracy = accuracy_score(y_test, y_pred)

# Step 5: Print the accuracy as a percentage
print(f'Accuracy: {accuracy * 100:.2f}%')