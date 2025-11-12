import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

export default function App() {
  return (
      <View style={styles.container}>
          <Text style={{ fontSize: 24 }}>RP Values</Text>
          <Text style={{ color: 'green' }}>Excellence</Text>
          <Text style={{ backgroundColor: 'yellow' }}>Customer-Centric</Text>
          <Text style={{ fontStyle: 'italic' }}>Integrity</Text>
          <Text style={{ textAlign: 'center', width: '100%' }}>Teamwork</Text>
          <Text style={{ backgroundColor: 'black', color: 'white' }}>Enterprising</Text>

          <Text style={styles.title}>Green Box Example</Text>
          <View style={styles.greenBox}>
              <Text style={styles.boxText}>Hello!</Text>
          </View>

          <StatusBar style="auto" />
      </View>


    // <View style={styles.parent}>
    //   <Text style={[styles.child, { backgroundColor: 'powderblue' }]}>Child One</Text>
    //   <Text style={[styles.child, { backgroundColor: 'skyblue' }]}>Child Two</Text>
    //   <Text style={[styles.child, { backgroundColor: 'steelblue' }]}>Child Three</Text>
    // </View>


    // <View style={[styles.parent, { flex: 1 }]}>
    //   <Text style={[styles.child, { backgroundColor: 'powderblue', flex: 1 }]}>Child One</Text>
    //   <Text style={[styles.child, { backgroundColor: 'skyblue', flex: 1 }]}>Child Two</Text>
    //   <Text style={[styles.child, { backgroundColor: 'steelblue', flex: 1 }]}>Child Three</Text>
    // </View>

 
    // <View style={styles.parent}>
    //   <Text style={[styles.child, { backgroundColor: 'powderblue', maxWidth: 90 }]}>Child One</Text>
    //   <Text style={[styles.child, { backgroundColor: 'skyblue' }]}>Child Two</Text>
    //   <Text style={[styles.child, { backgroundColor: 'steelblue', maxHeight: 120 }]}>Child Three</Text>
    // </View>

    
    // <View style={styles.parent}>
    //   <Text style={[styles.child, { backgroundColor: 'powderblue', flex: 1 }]}>Child One</Text>
    //   <Text style={[styles.child, { backgroundColor: 'skyblue', flex: 2 }]}>Child Two</Text>
    //   <Text style={[styles.child, { backgroundColor: 'steelblue', flex: 3 }]}>Child Three</Text>
    // </View>

    
    // <View style={[styles.parent, { justifyContent: 'space-around' }]}>
    //   <Text style={[styles.child, { backgroundColor: 'powderblue' }]}>Child One</Text>
    //   <Text style={[styles.child, { backgroundColor: 'skyblue' }]}>Child Two</Text>
    //   <Text style={[styles.child, { backgroundColor: 'steelblue' }]}>Child Three</Text>
    // </View>
  );
}

const styles = StyleSheet.create({
  parent: {
    flexDirection: 'row', // try 'column' to test vertical layout
    backgroundColor: '#F5fcff',
    borderColor: '#0099AA',
    borderWidth: 5,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  child: {
    borderWidth: 2,
    textAlign: 'center',
    fontSize: 24,
    margin: 5,
  },
});
