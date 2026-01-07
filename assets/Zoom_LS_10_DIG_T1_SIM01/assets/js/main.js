var arraing_val=[0,5,10,30,100];
var interval1,interval;
var interval2, interval3, interval4,interval5;
var img_hun=0,img_hun1=0,img_hun2=0,img_hun3=0,countable=0,img_hun5=0;
$(document).ready(function()
{
	$(".clicking").click(function()
	{
		var getting_id=$(this).attr("id").split("round")[1];
		var a = arraing_val.indexOf(parseInt(getting_id));
		countable=a;
		$(".point,.dum").hide();
		$(".area"+getting_id).show();
		$(".sugar_input").val(getting_id);
		$(".sprite"+getting_id).show();
		$(".box_bg").attr("src","assets/images/zoom"+arraing_val[countable]+"/1.png");
	});
	$(".zoom_click").click(function()
	{
		$(".box_bg").show();
	});
	$(".instr_btn").click(function()
	{
		$(".popup1,.black_screen").fadeIn(500);
		$(".popup").fadeOut(500);
	});
	$(".close_btn1").click(function()
	{
		$(".popup1,.black_screen").fadeOut(500);
	});
	load();
	function load()
	{
		$(".sugar_input,.waterpotential_input").blur();
		if(navigator.userAgent.toLowerCase().indexOf("firefox") > -1 )
		{
			$(".sugar").css("left","18px");
			$(".dummy_txtbox").css("left","157px");
			$(".up_btn,.down_btn").css("left","201px");
			$(".sugar_input").css({"top":"15px","left":"165px"});
			//$(".waterpotential_input").css({"top":"256px","left":"41px"});
			$(".list").css({"top":"60px","left":"37px"});
			$(".hide_input1").css("left","115px");
		}
		 if(navigator.userAgent.toLowerCase().indexOf("mac") > -1)
		{
			$(".sugar_txt").css("left","2px");
			$(".waterpotential_txt").css("left","20px");
			$('#utube1').css('left','225px');
			$(".waterpotential_txt2").css("left","405px");
			$(".waterpotential_input").css({"top":"258px","left":"47px"});
			$(".dummy_txtbox").css("left","152px");
			$(".sugar_input").css("left","158px");
			$(".up_btn,.down_btn").css("left","196px");
		}
		if(navigator.userAgent.match(/iPad/i)!= null)
		{
			$(".hide_input1").css("left","137px");
			$(".waterpotential_txt").css("left","20px");
			$(".waterpotential_txt2").css("left","408px");
			$(".waterpotential_input").css({"top":"258px","left":"47px"});
		} 
		$(".dummydiv2").show();
		$(".reset_button").css("opacity","0.5");
		$(".hide_div").hide();
		for(i=1;i<=400;i++)
		{
			
		}
	}
	$(".up_btn").click(function(){
		 countable++;
		 if(countable>4)
		 {
			 $(".sugar_input").val(100);
			 countable=4;
		 }
		 else
		 {
			  $(".sugar_input").val(arraing_val[countable]);
		 }
		 $(".box_bg").attr("src","assets/images/zoom"+arraing_val[countable]+"/1.png");
		 $(".dum,.point").hide();
		 $(".sprite"+arraing_val[countable]).show();
		 $(".area"+arraing_val[countable]).show(); 
	});
	$(".down_btn").click(function(){
		countable--;
		 if(countable<0)
		 {
			 $(".sugar_input").val(0);
			 countable=0;
		 }
		 else
		 {
			  $(".sugar_input").val(arraing_val[countable]);
		 }
		  $(".box_bg").attr("src","assets/images/zoom"+arraing_val[countable]+"/1.png");
		 $(".dum,.point").hide();
		 $(".sprite"+arraing_val[countable]).show();
		 $(".area"+arraing_val[countable]).show(); 
	});
	$(".help_btn").click(function(){
		$(".popup,.black_screen").fadeIn(500);
		$(".popup1").fadeOut(500);
	});
	$(".close_btn").click(function(){
		$(".popup,.black_screen").fadeOut(500);
	});	
	
	function zoom_part100()
	{
		//value 100
		interval1=setInterval(function(){
			img_hun1++;
			if(parseInt($(".sugar_input").val())==100)
			{
				if(img_hun1>=400)
				{
					clearInterval(interval1);
				}
				$(".box_bg").attr("src","assets/images/zoom100/"+img_hun1+".png");
			}
		},75);
	}		
	function zoom_part5()
	{
		//value 5
		interval4=setInterval(function(){
			img_hun1++;
			if(parseInt($(".sugar_input").val())==5)
			{
				if(img_hun1>=400)
				{
					clearInterval(interval4);
				}
				$(".box_bg").attr("src","assets/images/zoom5/"+img_hun1+".png");
			}
		},150);
	}
	function zoom_part0()
	{
		//value 0
		interval5=setInterval(function(){
			img_hun1++;
			if(parseInt($(".sugar_input").val())==0)
			{
				if(img_hun1>=400)
				{
					clearInterval(interval5);
				}
				$(".box_bg").attr("src","assets/images/zoom0/"+img_hun1+".png");
			}
		},30);
	}
	function zoom_part10()
	{
		//value 10
		interval3=setInterval(function(){
			img_hun1++;
			if(parseInt($(".sugar_input").val())==10)
			{
				if(img_hun1>=400)
				{
					clearInterval(interval3);
				}
				$(".box_bg").attr("src","assets/images/zoom10/"+img_hun1+".png");
			}
		},125);
	}
	
	function zoom_part30()
	{
		//value 10
		interval3=setInterval(function(){
			img_hun1++;
			if(parseInt($(".sugar_input").val())==30)
			{
				if(img_hun1>=400)
				{
					clearInterval(interval3);
				}
				$(".box_bg").attr("src","assets/images/zoom30/"+img_hun1+".png");
			}
		},100);
	}
	

	function dum100()
	{
			$(".box_bg").attr("src","assets/images/zoom100/1.png");
			$('.dummy_arr_hide').css('display','none');
			$('.dummy_arr_hide').css('z-index','10000001');
			
			var water_pot_change=-15;
			var myVal=0;
			interval=setInterval(function(){
			img_hun++;
			water_pot_change=water_pot_change+0.0375;
			myVal=Math.round(water_pot_change * 100) / 100;
			$(".waterpotential_input2").val(myVal);
			if(img_hun>=400)
			{
				clearInterval(interval);
			}
			$(".sprite100").attr("src","assets/images/100/"+img_hun+".png");
		},75);
		
		
	}
	function dum30()
	{
			$(".box_bg").attr("src","assets/images/zoom30/1.png");
			$('.dummy_arr_hide').css('display','none');
			$('.dummy_arr_hide').css('z-index','10000001');
			var water_pot_change=-7;
			var myVal=0;
			interval=setInterval(function(){
			img_hun++;
			water_pot_change=water_pot_change+0.0174;
			myVal=Math.round(water_pot_change * 100) / 100;
			$(".waterpotential_input2").val(myVal);
			if(img_hun>=400)
			{
				$(".waterpotential_input2").val(0);
				clearInterval(interval);
			}
			$(".sprite30").attr("src","assets/images/30/"+img_hun+".png");
		},100);
	}
	function dum10()
	{
			$(".box_bg").attr("src","assets/images/zoom10/1.png");
			$('.dummy_arr_hide').css('display','none');
			$('.dummy_arr_hide').css('z-index','10000001');
			var water_pot_change=-2;
			var myVal=0;
			interval=setInterval(function(){
			img_hun++;
			water_pot_change=water_pot_change+0.005;
			myVal=Math.round(water_pot_change * 100) / 100;
			$(".waterpotential_input2").val(myVal);
			if(img_hun>=400)
			{
				clearInterval(interval);
			}
			$(".sprite10").attr("src","assets/images/10/"+img_hun+".png");
		},125);
	}
	function dum5()
	{
			$(".box_bg").attr("src","assets/images/zoom5/1.png");
			$('.dummy_arr_hide').css('display','none');
			$('.dummy_arr_hide').css('z-index','10000001');
			var water_pot_change=-0.8;
			var myVal=0;
			interval=setInterval(function(){
			img_hun++;
			water_pot_change=water_pot_change+0.0020;
			myVal=Math.round(water_pot_change * 100) / 100;
			$(".waterpotential_input2").val(myVal);
			if(img_hun>=400)
			{
				clearInterval(interval);
			}
			$(".sprite5").attr("src","assets/images/5/"+img_hun+".png");
		},150);
	}
	function dum0()
	{
			$(".box_bg").attr("src","assets/images/zoom0/1.png");
			$('.dummy_arr_hide').css('display','block');
			$('.dummy_arr_hide').css('z-index','10000004');
			interval=setInterval(function(){
			img_hun++;
			if(img_hun>=400)
			{
				$(".waterpotential_input2").val(0);
				clearInterval(interval);
			}
			$(".sprite0").attr("src","assets/images/0/"+img_hun+".png");
		},30);
	}
	$(".reset_button").click(function(){
		
		countable=0;
		img_hun=0;
		img_hun1=0;
		clearInterval(interval);
		clearInterval(interval1);
		clearInterval(interval2);
		clearInterval(interval3);
		clearInterval(interval4);
		clearInterval(interval5);
		$(this).css("opacity","0.5");
		$('.dummy_arr_hide').css('display','block');
			$('.dummy_arr_hide').css('z-index','10000004');
		$(".sprite30").attr("src","assets/images/30/1.png");
		$(".sprite10").attr("src","assets/images/10/1.png");
		$(".sprite5").attr("src","assets/images/5/1.png");
		$(".sprite100").attr("src","assets/images/100/1.png");
		$(".sprite0").attr("src","assets/images/0/1.png");
		$(".box_bg").attr("src","assets/images/zoom0/1.png");
		$(".up_down_dummy,.dummydiv1,.dum,.hide_div,.point,.bg_zoom").hide();
		$(".sprite0,.dummydiv2,.area0").show();
		$(".go_button").css("opacity","1");
		$(".sugar_input").val(0);
		$(".rsize span").text(0);
		$(".waterpotential_input").val(0);
		$(".waterpotential_input2").val(0);
	});
	$(".go_button").click(function(){
		$(".hide_div,.up_down_dummy,.zoom_click,.dummydiv1").show();
		$(".dummydiv2,.dummy_sprite").hide();
		$(".reset_button").css("opacity","1");
		$(this).css("opacity","0.5");
		$(".box_bg").show();
		$(".sprite"+parseInt($(".sugar_input").val())).show();
		if(parseInt($(".sugar_input").val())==100)
		{
		dum100();
		zoom_part100();
		}
		else if(parseInt($(".sugar_input").val())==30)
		{
		dum30();
		zoom_part30();
		}
		else if(parseInt($(".sugar_input").val())==10)
		{
		dum10();
		zoom_part10();
		}
		else if(parseInt($(".sugar_input").val())==5)
		{
		dum5();
		zoom_part5();
		}
		else if(parseInt($(".sugar_input").val())==0)
		{
		dum0();
		zoom_part0();
		}
	});
});	