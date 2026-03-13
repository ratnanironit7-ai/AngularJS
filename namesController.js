angular.module('myApp', []).controller('namesCtrl', function($scope) {
  $scope.names = [
    {name:'Jani',job:'CA',salary:100000},
    {name:'Hege',job:'CS',salary:200000},
    {name:'Kai',job:'Police',salary:300000}
  ];
});